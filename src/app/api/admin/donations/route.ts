import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { requireAuth, parsePagination } from '@/lib/api-helpers';
import { createNotification, logActivity } from '@/lib/notifications';

const CHARITY_RATE = 0.0015; // 0.15%

export async function GET(request: NextRequest) {
  try {
    const auth = requireAuth(request);
    if (auth instanceof NextResponse) return auth;

    const url = new URL(request.url);
    const { page, limit, offset } = parsePagination(url);

    const search = url.searchParams.get('search') || '';
    const merchantId = url.searchParams.get('merchant_id') || '';
    const month = url.searchParams.get('month') || '';
    const year = url.searchParams.get('year') || '';

    const conditions: string[] = [];
    const params: (string | number)[] = [];

    if (search) {
      conditions.push('m.business_name LIKE ?');
      params.push(`%${search}%`);
    }

    if (merchantId) {
      conditions.push('md.merchant_id = ?');
      params.push(parseInt(merchantId, 10));
    }

    if (month) {
      conditions.push('md.month = ?');
      params.push(parseInt(month, 10));
    }

    if (year) {
      conditions.push('md.year = ?');
      params.push(parseInt(year, 10));
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const [countResult, donationsResult, summaryResult] = await Promise.all([
      db.execute({
        sql: `SELECT COUNT(*) as total FROM merchant_donations md LEFT JOIN merchants m ON m.id = md.merchant_id ${whereClause}`,
        args: params,
      }),
      db.execute({
        sql: `SELECT md.*, m.business_name
              FROM merchant_donations md
              LEFT JOIN merchants m ON m.id = md.merchant_id
              ${whereClause}
              ORDER BY md.year DESC, md.month DESC, md.created_at DESC
              LIMIT ? OFFSET ?`,
        args: [...params, limit, offset],
      }),
      db.execute({
        sql: `SELECT
                COALESCE(SUM(md.donation_amount), 0) as totalDonated,
                COUNT(DISTINCT md.merchant_id) as merchantCount
              FROM merchant_donations md
              LEFT JOIN merchants m ON m.id = md.merchant_id
              ${whereClause}`,
        args: params,
      }),
    ]);

    const total = Number(countResult.rows[0]?.total ?? 0);
    const totalPages = Math.ceil(total / limit);
    const totalDonated = Number(summaryResult.rows[0]?.totalDonated ?? 0);
    const merchantCount = Number(summaryResult.rows[0]?.merchantCount ?? 0);

    return NextResponse.json({
      donations: donationsResult.rows,
      total,
      page,
      totalPages,
      summary: {
        totalDonated,
        avgPerMerchant: merchantCount > 0 ? Math.round((totalDonated / merchantCount) * 100) / 100 : 0,
      },
    });
  } catch (error) {
    console.error('Error fetching donations:', error);
    return NextResponse.json({ error: 'Failed to fetch donations' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = requireAuth(request);
    if (auth instanceof NextResponse) return auth;

    const body = await request.json();
    const {
      merchant_id, donation_amount, processing_volume,
      charity_name, month, year, notes, auto_calculate,
    } = body;

    // Validate required fields
    if (!merchant_id) {
      return NextResponse.json({ error: 'merchant_id is required' }, { status: 400 });
    }
    if (!month || month < 1 || month > 12) {
      return NextResponse.json({ error: 'month must be between 1 and 12' }, { status: 400 });
    }
    if (!year || year < 2020 || year > 2100) {
      return NextResponse.json({ error: 'year must be between 2020 and 2100' }, { status: 400 });
    }

    // Verify merchant exists
    const merchantResult = await db.execute({
      sql: 'SELECT id, business_name FROM merchants WHERE id = ?',
      args: [merchant_id],
    });
    if (!merchantResult.rows[0]) {
      return NextResponse.json({ error: 'Merchant not found' }, { status: 400 });
    }
    const businessName = String(merchantResult.rows[0].business_name);

    // Calculate donation amount
    let finalAmount: number;
    const finalVolume = processing_volume ? Number(processing_volume) : 0;

    if (auto_calculate) {
      if (!processing_volume || Number(processing_volume) <= 0) {
        return NextResponse.json({ error: 'processing_volume is required for auto-calculation' }, { status: 400 });
      }
      finalAmount = Math.round(finalVolume * CHARITY_RATE * 100) / 100;
    } else {
      if (!donation_amount || Number(donation_amount) <= 0) {
        return NextResponse.json({ error: 'donation_amount is required' }, { status: 400 });
      }
      finalAmount = Math.round(Number(donation_amount) * 100) / 100;
    }

    // Validate optional field lengths
    if (charity_name && String(charity_name).length > 200) {
      return NextResponse.json({ error: 'charity_name must be under 200 characters' }, { status: 400 });
    }
    if (notes && String(notes).length > 10000) {
      return NextResponse.json({ error: 'notes must be under 10000 characters' }, { status: 400 });
    }

    const result = await db.execute({
      sql: `INSERT INTO merchant_donations (merchant_id, donation_amount, processing_volume, charity_name, month, year, notes)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
      args: [
        merchant_id,
        finalAmount,
        finalVolume,
        charity_name?.trim() || 'General Fund',
        month,
        year,
        notes?.trim() || null,
      ],
    });

    const donationId = Number(result.lastInsertRowid);

    logActivity('create', 'donation', donationId, `Created donation: $${finalAmount} for ${businessName}`, auth.userId);
    createNotification('stage_change', 'New Donation', `$${finalAmount} donated via ${businessName}`, 'donation', donationId);

    const donationResult = await db.execute({
      sql: `SELECT md.*, m.business_name
            FROM merchant_donations md
            LEFT JOIN merchants m ON m.id = md.merchant_id
            WHERE md.id = ?`,
      args: [donationId],
    });

    return NextResponse.json({ success: true, donation: donationResult.rows[0] }, { status: 201 });
  } catch (error) {
    console.error('Error creating donation:', error);
    const message = error instanceof Error && error.message.includes('UNIQUE')
      ? 'A donation record already exists for this merchant, month, year, and charity combination'
      : 'Failed to create donation';
    return NextResponse.json({ error: message }, { status: error instanceof Error && error.message.includes('UNIQUE') ? 409 : 500 });
  }
}
