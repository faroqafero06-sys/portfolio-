import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

function respond(status, data = null, message = '', code = 200) {
  return NextResponse.json({ status, data, message }, { status: code });
}

export async function GET() {
  try {
    const rows = await query('SELECT id, name FROM categories ORDER BY name ASC');
    return respond('success', rows, 'Kategori berhasil dimuat.');
  } catch (e) {
    return respond('error', null, e.message, 500);
  }
}
