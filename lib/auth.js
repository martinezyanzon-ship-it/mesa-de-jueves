import { cookies } from 'next/headers';
import crypto from 'crypto';

const COOKIE_NAME = 'mdj_auth';

function expectedToken() {
  const password = process.env.ADMIN_PASSWORD || '';
  const secret = process.env.SESSION_SECRET || 'fallback-secret';
  return crypto.createHmac('sha256', secret).update(password).digest('hex');
}

export function isAuthenticated() {
  try {
    const c = cookies().get(COOKIE_NAME);
    if (!c) return false;
    return c.value === expectedToken();
  } catch (e) {
    console.error('[auth] isAuthenticated error:', e?.message);
    return false;
  }
}

export function setAuthCookie() {
  try {
    cookies().set(COOKIE_NAME, expectedToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    });
  } catch (e) {
    console.error('[auth] setAuthCookie error:', e?.message);
  }
}

export function clearAuthCookie() {
  try {
    cookies().delete(COOKIE_NAME);
  } catch (e) {
    console.error('[auth] clearAuthCookie error:', e?.message);
  }
}

export function checkPassword(password) {
  if (!password || !process.env.ADMIN_PASSWORD) return false;
  return password === process.env.ADMIN_PASSWORD;
}
