import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { query } from '@/lib/db';
import { signJWT, AUTH_COOKIE } from '@/lib/auth';

export async function POST(request) {
  try {
    const { login, password } = await request.json();

    if (!login || !password) {
      return NextResponse.json({ status: 'error', data: null, message: 'Username/email dan password wajib diisi.' }, { status: 422 });
    }

    // Find by username or email
    const users = await query(
      'SELECT id, username, email, password_hash FROM users WHERE username = ? OR email = ? LIMIT 1',
      [login.toLowerCase(), login.toLowerCase()]
    );

    if (users.length === 0) {
      return NextResponse.json({ status: 'error', data: null, message: 'Username/email atau password salah.' }, { status: 401 });
    }

    const user    = users[0];
    const isValid = await bcrypt.compare(password, user.password_hash);

    if (!isValid) {
      return NextResponse.json({ status: 'error', data: null, message: 'Username/email atau password salah.' }, { status: 401 });
    }

    const token = await signJWT({ id: user.id, username: user.username, email: user.email });

    const response = NextResponse.json(
      { status: 'success', data: { id: user.id, username: user.username }, message: 'Login berhasil.' },
      { status: 200 }
    );
    response.cookies.set(AUTH_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });
    return response;
  } catch (e) {
    return NextResponse.json({ status: 'error', data: null, message: e.message }, { status: 500 });
  }
}
