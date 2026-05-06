import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { query, insert } from '@/lib/db';
import { signJWT, AUTH_COOKIE } from '@/lib/auth';

export async function POST(request) {
  try {
    const { username, email, password } = await request.json();

    if (!username || !email || !password) {
      return NextResponse.json({ status: 'error', data: null, message: 'Username, email, dan password wajib diisi.' }, { status: 422 });
    }
    if (username.length < 3 || username.length > 50) {
      return NextResponse.json({ status: 'error', data: null, message: 'Username harus 3-50 karakter.' }, { status: 422 });
    }
    if (password.length < 6) {
      return NextResponse.json({ status: 'error', data: null, message: 'Password minimal 6 karakter.' }, { status: 422 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ status: 'error', data: null, message: 'Format email tidak valid.' }, { status: 422 });
    }

    // Check duplicate username / email
    const existing = await query(
      'SELECT id FROM users WHERE username = ? OR email = ? LIMIT 1',
      [username.toLowerCase(), email.toLowerCase()]
    );
    if (existing.length > 0) {
      return NextResponse.json({ status: 'error', data: null, message: 'Username atau email sudah terdaftar.' }, { status: 409 });
    }

    const password_hash = await bcrypt.hash(password, 12);
    const result = await insert(
      'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
      [username.toLowerCase(), email.toLowerCase(), password_hash]
    );

    const userId = result.insertId;
    const token  = await signJWT({ id: userId, username: username.toLowerCase(), email: email.toLowerCase() });

    const response = NextResponse.json(
      { status: 'success', data: { id: userId, username: username.toLowerCase() }, message: 'Akun berhasil dibuat.' },
      { status: 201 }
    );
    response.cookies.set(AUTH_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });
    return response;
  } catch (e) {
    return NextResponse.json({ status: 'error', data: null, message: e.message }, { status: 500 });
  }
}
