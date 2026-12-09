import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { requireAuth } from '@/lib/api-helpers';
import { logActivity } from '@/lib/notifications';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = requireAuth(request);
    if (auth instanceof NextResponse) return auth;

    const { id } = await params;
    const donationId = parseInt(id, 10);

    if (isNaN(donationId)) {
      return NextResponse.json({ error: 'Invalid donation ID' }, { status: 400 });
    }

    const result = await db.execute({
      sql: `SELECT md.*, m.business_name
            FROM merchant_donations md
            LEFT JOIN merchants m ON m.id = md.merchant_id
            WHERE md.id = ?`,
      args: [donationId],
    });

    if (!result.rows[0]) {
      return NextResponse.json({ error: 'Donation not found' }, { status: 404 });
    }

    return NextResponse.json({ donation: result.rows[0] });
  } catch (error) {
    console.error('Error fetching donation:', error);
    return NextResponse.json({ error: 'Failed to fetch donation' }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = requireAuth(request);
    if (auth instanceof NextResponse) return auth;

    const { id } = await params;
    const donationId = parseInt(id, 10);

    if (isNaN(donationId)) {
      return NextResponse.json({ error: 'Invalid donation ID' }, { status: 400 });
    }

    const existingResult = await db.execute({
      sql: 'SELECT * FROM merchant_donations WHERE id = ?',
      args: [donationId],
    });

    if (!existingResult.rows[0]) {
      return NextResponse.json({ error: 'Donation not found' }, { status: 404 });
    }

    const body = await request.json();
    const allowedFields = ['donation_amount', 'processing_volume', 'charity_name', 'month', 'year', 'notes'];

    const updates: string[] = [];
    const values: (string | number | null)[] = [];

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        if (field === 'month' && (body[field] < 1 || body[field] > 12)) {
          return NextResponse.json({ error: 'month must be between 1 and 12' }, { status: 400 });
        }
        if (field === 'year' && (body[field] < 2020 || body[field] > 2100)) {
          return NextResponse.json({ error: 'year must be between 2020 and 2100' }, { status: 400 });
        }
        if (field === 'donation_amount' && Number(body[field]) <= 0) {
          return NextResponse.json({ error: 'donation_amount must be greater than 0' }, { status: 400 });
        }
        updates.push(`${field} = ?`);
        values.push(body[field]);
      }
    }

    if (updates.length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }

    updates.push("updated_at = datetime('now')");
    values.push(donationId);

    await db.execute({
      sql: `UPDATE merchant_donations SET ${updates.join(', ')} WHERE id = ?`,
      args: values,
    });

    logActivity('update', 'donation', donationId, `Updated donation fields: ${Object.keys(body).join(', ')}`, auth.userId);

    const updatedResult = await db.execute({
      sql: `SELECT md.*, m.business_name
            FROM merchant_donations md
            LEFT JOIN merchants m ON m.id = md.merchant_id
            WHERE md.id = ?`,
      args: [donationId],
    });

    return NextResponse.json({ success: true, donation: updatedResult.rows[0] });
  } catch (error) {
    console.error('Error updating donation:', error);
    return NextResponse.json({ error: 'Failed to update donation' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = requireAuth(request);
    if (auth instanceof NextResponse) return auth;

    const { id } = await params;
    const donationId = parseInt(id, 10);

    if (isNaN(donationId)) {
      return NextResponse.json({ error: 'Invalid donation ID' }, { status: 400 });
    }

    const donationResult = await db.execute({
      sql: `SELECT md.*, m.business_name
            FROM merchant_donations md
            LEFT JOIN merchants m ON m.id = md.merchant_id
            WHERE md.id = ?`,
      args: [donationId],
    });
    const donation = donationResult.rows[0] as Record<string, unknown> | undefined;

    if (!donation) {
      return NextResponse.json({ error: 'Donation not found' }, { status: 404 });
    }

    await db.execute({ sql: 'DELETE FROM merchant_donations WHERE id = ?', args: [donationId] });

    logActivity('delete', 'donation', donationId, `Deleted donation: $${donation.donation_amount} for ${donation.business_name ?? 'Unknown'}`, auth.userId);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting donation:', error);
    return NextResponse.json({ error: 'Failed to delete donation' }, { status: 500 });
  }
}
