import { NextResponse } from 'next/server';
import { query, insert } from '@/lib/db';
import { getUserFromRequest } from '@/lib/auth';

function respond(status, data = null, message = '', code = 200) {
  return NextResponse.json({ status, data, message }, { status: code });
}

function getId(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  return id && /^\d+$/.test(id) ? parseInt(id, 10) : null;
}

export async function GET(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);

    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');

    let sql = `
      SELECT t.id, t.type, CAST(t.amount AS DECIMAL(15,2)) AS amount, t.date,
             t.category_id, c.name AS category, t.note
      FROM transactions t
      LEFT JOIN categories c ON c.id = t.category_id
      WHERE t.user_id = ?
    `;
    const params = [user.id];

    if (date) {
      sql += ' AND t.date = ?';
      params.push(date);
    }
    sql += ' ORDER BY t.date DESC, t.id DESC';

    const rows = await query(sql, params);
    return respond('success', rows, 'Transaksi berhasil dimuat.');
  } catch (e) {
    return respond('error', null, e.message, 500);
  }
}

export async function POST(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);

    const data = await request.json();
    if (!data.type || !data.amount || !data.date) {
      return respond('error', null, 'Field type, amount, date wajib diisi.', 422);
    }
    if (!['income', 'expense'].includes(data.type)) {
      return respond('error', null, 'Tipe transaksi harus income atau expense.', 422);
    }

    const result = await insert(
      'INSERT INTO transactions (user_id, type, amount, date, category_id, note) VALUES (?, ?, ?, ?, ?, ?)',
      [user.id, data.type, parseFloat(data.amount), data.date,
       data.category_id ? parseInt(data.category_id, 10) : null, data.note || null]
    );
    return respond('success', { id: result.insertId }, 'Transaksi ditambahkan.', 201);
  } catch (e) {
    return respond('error', null, e.message, 500);
  }
}

export async function PUT(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);

    const id = getId(request);
    if (!id) return respond('error', null, 'ID transaksi wajib disertakan.', 400);

    const data = await request.json();
    if (!data.type || !data.amount || !data.date) {
      return respond('error', null, 'Field type, amount, date wajib diisi.', 422);
    }

    await query(
      'UPDATE transactions SET type=?, amount=?, date=?, category_id=?, note=? WHERE id=? AND user_id=?',
      [data.type, parseFloat(data.amount), data.date,
       data.category_id ? parseInt(data.category_id, 10) : null,
       data.note || null, id, user.id]
    );
    return respond('success', { id }, 'Transaksi diperbarui.');
  } catch (e) {
    return respond('error', null, e.message, 500);
  }
}

export async function DELETE(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);

    const id = getId(request);
    if (!id) return respond('error', null, 'ID transaksi wajib disertakan.', 400);

    await query('DELETE FROM transactions WHERE id=? AND user_id=?', [id, user.id]);
    return respond('success', { id }, 'Transaksi dihapus.');
  } catch (e) {
    return respond('error', null, e.message, 500);
  }
}
