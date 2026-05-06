import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getUserFromRequest } from '@/lib/auth';

function respond(status, data = null, message = '', code = 200) {
  return NextResponse.json({ status, data, message }, { status: code });
}

export async function GET(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);

    const { searchParams } = new URL(request.url);
    const period  = searchParams.get('period') || 'daily';
    const allowed = ['daily', 'monthly', 'yearly'];
    if (!allowed.includes(period)) return respond('error', null, 'Period harus daily, monthly, atau yearly.', 422);

    const formats = { daily: '%Y-%m-%d', monthly: '%Y-%m', yearly: '%Y' };

    const series = await query(
      `SELECT DATE_FORMAT(date, ?) AS label,
              COALESCE(SUM(CASE WHEN type='income' THEN amount ELSE 0 END),0) AS income,
              COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END),0) AS expense
       FROM transactions WHERE user_id=? GROUP BY label ORDER BY label ASC`,
      [formats[period], user.id]
    );

    const categories = await query(
      `SELECT COALESCE(c.name,'Uncategorized') AS category, COALESCE(SUM(t.amount),0) AS total
       FROM transactions t LEFT JOIN categories c ON c.id=t.category_id
       WHERE t.type='expense' AND t.user_id=? GROUP BY category ORDER BY total DESC`,
      [user.id]
    );

    return respond('success', { series, categories }, 'Statistik berhasil dimuat.');
  } catch (e) { return respond('error', null, e.message, 500); }
}
