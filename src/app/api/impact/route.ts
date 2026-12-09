import { NextResponse } from 'next/server';
import db from '@/lib/db';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export async function GET() {
  try {
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    // 12 months ago for trend
    const trendStart = new Date(now);
    trendStart.setMonth(trendStart.getMonth() - 11);
    const trendStartMonth = trendStart.getMonth() + 1;
    const trendStartYear = trendStart.getFullYear();

    const [totalsResult, currentMonthResult, trendResult, topMerchantsResult] = await Promise.all([
      db.execute('SELECT COALESCE(SUM(donation_amount), 0) as totalDonated, COUNT(DISTINCT merchant_id) as totalBusinesses, COUNT(DISTINCT charity_name) as totalCharities FROM merchant_donations'),

      db.execute({
        sql: 'SELECT COALESCE(SUM(donation_amount), 0) as total FROM merchant_donations WHERE month = ? AND year = ?',
        args: [currentMonth, currentYear],
      }),

      db.execute({
        sql: `SELECT month, year, SUM(donation_amount) as total
              FROM merchant_donations
              WHERE (year * 12 + month) >= (? * 12 + ?)
              GROUP BY year, month
              ORDER BY year ASC, month ASC`,
        args: [trendStartYear, trendStartMonth],
      }),

      db.execute(
        `SELECT
           md.merchant_id as merchantId,
           m.business_name as businessName,
           SUM(md.donation_amount) as totalDonated,
           (SELECT md2.charity_name FROM merchant_donations md2
            WHERE md2.merchant_id = md.merchant_id
            ORDER BY md2.year DESC, md2.month DESC LIMIT 1) as charityName
         FROM merchant_donations md
         JOIN merchants m ON m.id = md.merchant_id
         GROUP BY md.merchant_id
         ORDER BY totalDonated DESC
         LIMIT 6`
      ),
    ]);

    const totalDonated = Number(totalsResult.rows[0]?.totalDonated ?? 0);
    const totalBusinesses = Number(totalsResult.rows[0]?.totalBusinesses ?? 0);
    const totalCharities = Number(totalsResult.rows[0]?.totalCharities ?? 0);
    const currentMonthDonated = Number(currentMonthResult.rows[0]?.total ?? 0);
    const avgDonationPerMerchant = totalBusinesses > 0 ? Math.round((totalDonated / totalBusinesses) * 100) / 100 : 0;

    const monthlyTrend = trendResult.rows.map((row) => ({
      month: Number(row.month),
      year: Number(row.year),
      label: `${MONTH_NAMES[Number(row.month) - 1]} ${row.year}`,
      total: Number(row.total),
    }));

    const topMerchants = topMerchantsResult.rows.map((row) => ({
      merchantId: Number(row.merchantId),
      businessName: String(row.businessName),
      totalDonated: Number(row.totalDonated),
      charityName: String(row.charityName ?? 'General Fund'),
    }));

    const response = NextResponse.json({
      totalDonated,
      totalBusinesses,
      totalCharities,
      avgDonationPerMerchant,
      currentMonthDonated,
      monthlyTrend,
      topMerchants,
    });

    response.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=60');
    return response;
  } catch (error) {
    console.error('Error fetching impact data:', error);
    return NextResponse.json({ error: 'Failed to fetch impact data' }, { status: 500 });
  }
}
