import { NextResponse } from 'next/server';
import { query, insert, getConnection } from '@/lib/db';
import { getUserFromRequest } from '@/lib/auth';

function respond(status, data = null, message = '', code = 200) {
  return NextResponse.json({ status, data, message }, { status: code });
}

function getAction(request) {
  const { searchParams } = new URL(request.url);
  return searchParams.get('action') || '';
}

function validatePeriod(data, partial = false) {
  if (!partial && (!data.start_date || !data.end_date || !data.budget_mode)) {
    return { error: 'Field start_date, end_date, budget_mode wajib diisi.', code: 422 };
  }
  const start = data.start_date || null;
  const end   = data.end_date   || null;
  const mode  = data.budget_mode || 'auto';
  let dailyBudget = data.daily_budget !== undefined && data.daily_budget !== ''
    ? parseFloat(data.daily_budget) : null;

  if (!['auto', 'manual'].includes(mode)) return { error: 'Mode budget harus auto atau manual.', code: 422 };
  if (!start || !end) return { error: 'Tanggal mulai dan tanggal akhir wajib diisi.', code: 422 };

  const totalDays = Math.round((new Date(`${end}T00:00:00`) - new Date(`${start}T00:00:00`)) / 86400000);
  if (totalDays <= 0) return { error: 'Tanggal akhir harus setelah tanggal mulai.', code: 422 };

  if (mode === 'manual') {
    if (dailyBudget === null || dailyBudget <= 0) return { error: 'Daily budget manual wajib diisi dan lebih dari 0.', code: 422 };
  } else {
    dailyBudget = null;
  }

  return {
    valid: {
      start_date: start, end_date: end, total_days: totalDays,
      budget_mode: mode, daily_budget: dailyBudget,
      linked_income_id: data.linked_income_id ? parseInt(data.linked_income_id, 10) : null,
    },
  };
}

async function currentBalance(userId) {
  const rows = await query(`
    SELECT
      COALESCE(SUM(CASE WHEN type='income' THEN amount ELSE 0 END),0) AS income,
      COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END),0) AS expense
    FROM transactions WHERE user_id=?`, [userId]);
  return parseFloat(rows[0].income) - parseFloat(rows[0].expense);
}

function periodPayload(period, balance = 0) {
  if (!period) return null;
  const today = new Date(); today.setHours(0,0,0,0);
  const start = new Date(`${period.start_date}T00:00:00`);
  const end   = new Date(`${period.end_date}T00:00:00`);
  const sisaHari = Math.max(0, Math.round((end - today) / 86400000));
  const isInRange = today >= start && today <= end;
  const status = isInRange ? 'ACTIVE' : (today > end ? 'EXPIRED' : 'NO_PERIOD');
  const computedDailyBudget = period.budget_mode === 'auto'
    ? (sisaHari > 0 ? balance / sisaHari : 0)
    : parseFloat(period.daily_budget);
  return { ...period, sisa_hari: sisaHari, periode_aktif: status === 'ACTIVE',
           periode_status: status, daily_budget: Math.round(computedDailyBudget * 100) / 100 };
}

async function activePeriod(userId) {
  const rows = await query(
    'SELECT * FROM financial_periods WHERE is_active=1 AND user_id=? ORDER BY id DESC LIMIT 1', [userId]);
  return rows[0] || null;
}

export async function GET(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);

    if (getAction(request) === 'active') {
      const period = periodPayload(await activePeriod(user.id), await currentBalance(user.id));
      return respond('success',
        period || { periode_aktif:false, periode_status:'NO_PERIOD', sisa_hari:0, daily_budget:0 },
        period ? 'Periode aktif berhasil dimuat.' : 'Tidak ada periode aktif.');
    }
    return respond('error', null, 'Endpoint tidak didukung.', 405);
  } catch (e) { return respond('error', null, e.message, 500); }
}

export async function POST(request) {
  let conn;
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);

    const data   = await request.json();
    const result = validatePeriod(data);
    if (result.error) return respond('error', null, result.error, result.code);

    conn = await getConnection();
    await conn.beginTransaction();
    await conn.execute('UPDATE financial_periods SET is_active=0 WHERE is_active=1 AND user_id=?', [user.id]);
    const [ins] = await conn.execute(
      'INSERT INTO financial_periods (user_id,start_date,end_date,total_days,budget_mode,daily_budget,linked_income_id,is_active) VALUES (?,?,?,?,?,?,?,1)',
      [user.id, result.valid.start_date, result.valid.end_date, result.valid.total_days,
       result.valid.budget_mode, result.valid.daily_budget, result.valid.linked_income_id]
    );
    await conn.commit();
    conn.release();
    return respond('success', { id: ins.insertId }, 'Periode baru dibuat.', 201);
  } catch (e) {
    if (conn) { try { await conn.rollback(); } catch(_){} conn.release(); }
    return respond('error', null, e.message, 500);
  }
}

export async function PUT(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);
    if (getAction(request) !== 'active') return respond('error', null, 'Endpoint tidak didukung.', 405);

    const existing = await activePeriod(user.id);
    if (!existing) return respond('error', null, 'Tidak ada periode aktif untuk diedit.', 404);

    const data   = await request.json();
    const merged = { ...existing, ...data };
    const result = validatePeriod(merged, true);
    if (result.error) return respond('error', null, result.error, result.code);

    await query(
      'UPDATE financial_periods SET start_date=?,end_date=?,total_days=?,budget_mode=?,daily_budget=?,linked_income_id=? WHERE id=? AND user_id=? AND is_active=1',
      [result.valid.start_date, result.valid.end_date, result.valid.total_days,
       result.valid.budget_mode, result.valid.daily_budget, result.valid.linked_income_id,
       existing.id, user.id]
    );
    return respond('success', { id: existing.id }, 'Periode aktif diperbarui.');
  } catch (e) { return respond('error', null, e.message, 500); }
}

export async function DELETE(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);
    if (getAction(request) !== 'active') return respond('error', null, 'Endpoint tidak didukung.', 405);

    const result = await query('UPDATE financial_periods SET is_active=0 WHERE is_active=1 AND user_id=?', [user.id]);
    return respond('success', { closed: result.affectedRows || 0 }, 'Periode aktif ditutup.');
  } catch (e) { return respond('error', null, e.message, 500); }
}
