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
    const month = searchParams.get('month') || new Date().toISOString().slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(month)) return respond('error', null, 'Format month harus YYYY-MM.', 422);

    const rows = await query(
      `SELECT date,
         COALESCE(SUM(CASE WHEN type='income' THEN amount ELSE 0 END),0) AS total_income,
         COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END),0) AS total_expense,
         COALESCE(SUM(CASE WHEN type='income' THEN amount WHEN type='expense' THEN -amount ELSE 0 END),0) AS net
       FROM transactions
       WHERE DATE_FORMAT(date,'%Y-%m')=? AND user_id=?
       GROUP BY date ORDER BY date ASC`,
      [month, user.id]
    );

    const data = {};
    for (const row of rows) {
      const income  = parseFloat(row.total_income);
      const expense = parseFloat(row.total_expense);
      data[row.date] = {
        total_income:  Math.round(income * 100) / 100,
        total_expense: Math.round(expense * 100) / 100,
        net:           Math.round(parseFloat(row.net) * 100) / 100,
        has_income:    income > 0,
        has_expense:   expense > 0,
      };
    }
    return respond('success', data, 'Data kalender berhasil dimuat.');
  } catch (e) { return respond('error', null, e.message, 500); }
}
