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

    const rows = await query(`
      SELECT r.*, c.name AS category
      FROM recurring_transactions r
      LEFT JOIN categories c ON c.id = r.category_id
      WHERE r.user_id = ?
      ORDER BY r.start_date DESC`, [user.id]);
    return respond('success', rows, 'Recurring transactions berhasil dimuat.');
  } catch (e) { return respond('error', null, e.message, 500); }
}
