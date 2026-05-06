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

function goalStatus(current, target) {
  return target > 0 && current >= target ? 'achieved' : 'active';
}

export async function GET(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);

    const rows = await query(
      'SELECT * FROM goals WHERE user_id = ? ORDER BY status ASC, deadline IS NULL ASC, deadline ASC, id DESC',
      [user.id]
    );
    return respond('success', rows, 'Goals berhasil dimuat.');
  } catch (e) {
    return respond('error', null, e.message, 500);
  }
}

export async function POST(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);

    const data = await request.json();
    if (!data.name || !data.target_amount) {
      return respond('error', null, 'Field name, target_amount wajib diisi.', 422);
    }

    const current = data.current_amount ? parseFloat(data.current_amount) : 0;
    const target  = parseFloat(data.target_amount);

    const result = await insert(
      'INSERT INTO goals (user_id, name, target_amount, current_amount, deadline, status) VALUES (?, ?, ?, ?, ?, ?)',
      [user.id, data.name, target, current, data.deadline || null, goalStatus(current, target)]
    );
    return respond('success', { id: result.insertId }, 'Goal ditambahkan.', 201);
  } catch (e) {
    return respond('error', null, e.message, 500);
  }
}

export async function PUT(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);

    const id = getId(request);
    if (!id) return respond('error', null, 'ID goal wajib disertakan.', 400);

    const data     = await request.json();
    const existing = (await query('SELECT * FROM goals WHERE id=? AND user_id=?', [id, user.id]))[0];
    if (!existing)  return respond('error', null, 'Goal tidak ditemukan.', 404);

    const target  = data.target_amount !== undefined ? parseFloat(data.target_amount) : parseFloat(existing.target_amount);
    let   current;
    if (data.top_up !== undefined) {
      current = parseFloat(existing.current_amount) + parseFloat(data.top_up);
    } else if (data.current_amount !== undefined) {
      current = parseFloat(data.current_amount);
    } else {
      current = parseFloat(existing.current_amount);
    }

    await query(
      'UPDATE goals SET name=?, target_amount=?, current_amount=?, deadline=?, status=? WHERE id=? AND user_id=?',
      [data.name ?? existing.name, target, current,
       data.deadline !== undefined ? data.deadline : existing.deadline,
       data.status ?? goalStatus(current, target), id, user.id]
    );
    return respond('success', { id }, 'Goal diperbarui.');
  } catch (e) {
    return respond('error', null, e.message, 500);
  }
}

export async function DELETE(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);

    const id = getId(request);
    if (!id) return respond('error', null, 'ID goal wajib disertakan.', 400);

    await query('DELETE FROM goals WHERE id=? AND user_id=?', [id, user.id]);
    return respond('success', { id }, 'Goal dihapus.');
  } catch (e) {
    return respond('error', null, e.message, 500);
  }
}
