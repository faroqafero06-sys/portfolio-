import { SignJWT, jwtVerify } from 'jose';

export const AUTH_COOKIE = 'ufinance_token';
const JWT_EXPIRY = '7d';

function getSecret() {
  const secret = process.env.APP_SECRET;
  if (!secret) throw new Error('APP_SECRET env var is not set.');
  return new TextEncoder().encode(secret);
}

/**
 * Sign a JWT with user payload.
 * @param {{ id: number, username: string, email: string }} payload
 * @returns {Promise<string>} signed JWT string
 */
export async function signJWT(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(JWT_EXPIRY)
    .sign(getSecret());
}

/**
 * Verify a JWT and return its payload.
 * @param {string} token
 * @returns {Promise<{ id: number, username: string, email: string } | null>}
 */
export async function verifyJWT(token) {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload;
  } catch {
    return null;
  }
}

/**
 * Extract user payload from a Next.js Request cookie.
 * @param {Request} request
 * @returns {Promise<{ id: number, username: string, email: string } | null>}
 */
export async function getUserFromRequest(request) {
  // Try cookie first
  const cookieHeader = request.headers.get('cookie') || '';
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${AUTH_COOKIE}=([^;]+)`));
  if (match?.[1]) {
    return verifyJWT(decodeURIComponent(match[1]));
  }
  // Fallback: Authorization: Bearer <token>
  const auth = request.headers.get('authorization') || '';
  if (auth.startsWith('Bearer ')) {
    return verifyJWT(auth.slice(7));
  }
  return null;
}
