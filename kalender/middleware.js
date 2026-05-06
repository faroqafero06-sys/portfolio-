import { NextResponse } from 'next/server';
import { verifyJWT, AUTH_COOKIE } from '@/lib/auth';

// Routes that don't need auth
const PUBLIC_PAGES = ['/login', '/register'];
const PUBLIC_API   = ['/api/auth/login', '/api/auth/register'];

function getToken(request) {
  const cookieHeader = request.headers.get('cookie') || '';
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${AUTH_COOKIE}=([^;]+)`));
  return match?.[1] ? decodeURIComponent(match[1]) : null;
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Always allow static files and Next.js internals
  if (pathname.startsWith('/_next') || pathname.startsWith('/styles') || pathname.startsWith('/assets')) {
    return NextResponse.next();
  }

  // Allow OPTIONS preflight
  if (request.method === 'OPTIONS') {
    return new NextResponse(null, { status: 204 });
  }

  // Public API routes (login/register endpoints) — no auth needed
  if (PUBLIC_API.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // Verify JWT from cookie
  const token = getToken(request);
  const user  = token ? await verifyJWT(token) : null;

  // ── API routes ── require valid JWT → 401 if missing
  if (pathname.startsWith('/api/')) {
    if (!user) {
      return NextResponse.json(
        { status: 'error', data: null, message: 'Unauthorized. Silakan login terlebih dahulu.' },
        { status: 401 }
      );
    }
    return NextResponse.next();
  }

  // ── Page routes ──
  // Already logged in → redirect away from login/register pages
  if (user && PUBLIC_PAGES.includes(pathname)) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Not logged in → redirect to login
  if (!user && !PUBLIC_PAGES.includes(pathname)) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
