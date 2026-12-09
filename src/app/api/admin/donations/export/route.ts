import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { requireAuth } from '@/lib/api-helpers';

export async function GET(request: NextRequest) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  const result = await db.execute(
    `SELECT md.*, m.business_name
     FROM merchant_donations md
     LEFT JOIN merchants m ON m.id = md.merchant_id
     ORDER BY md.year DESC, md.month DESC, md.created_at DESC`
  );

  const headers = [
    'ID', 'Merchant ID', 'Business Name', 'Donation Amount', 'Processing Volume',
    'Charity Name', 'Month', 'Year', 'Notes', 'Created At',
  ];

  const csvRows = [headers.join(',')];

  for (const row of result.rows) {
    csvRows.push(
      [
        row.id,
        row.merchant_id,
        `"${String(row.business_name ?? '').replace(/"/g, '""')}"`,
        row.donation_amount,
        row.processing_volume,
        `"${String(row.charity_name ?? '').replace(/"/g, '""')}"`,
        row.month,
        row.year,
        `"${String(row.notes ?? '').replace(/"/g, '""')}"`,
        row.created_at,
      ].join(',')
    );
  }

  return new NextResponse(csvRows.join('\n'), {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': `attachment; filename="donations-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
