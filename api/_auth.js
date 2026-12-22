// Serverda parol xeshlash (scrypt) va HMAC imzolangan HttpOnly sessiya cookie tekshiruvi
import crypto from 'node:crypto';

const COOKIE_NAME = 'pg_session';
const TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 kun

function getSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error('AUTH_SECRET must be set (at least 16 characters)');
  }
  return secret;
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  const [salt, key] = String(storedHash || '').split(':');
  if (!salt || !key) return false;
  const keyBuf = Buffer.from(key, 'hex');
  const derived = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(keyBuf, derived);
}

export function signSession(username) {
  const payload = Buffer.from(JSON.stringify({ u: username, exp: Date.now() + TTL_MS })).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data?.u || Date.now() > Number(data.exp)) return null;
    return { username: data.u };
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const header = req.headers?.cookie || '';
  return Object.fromEntries(
    header.split(';').map((c) => {
      const idx = c.indexOf('=');
      return idx === -1 ? ['', ''] : [c.slice(0, idx).trim(), decodeURIComponent(c.slice(idx + 1).trim())];
    }),
  );
}

export function setSessionCookie(res, token) {
  const isProd = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';
  const flags = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${Math.floor(TTL_MS / 1000)}`,
  ];
  if (isProd) flags.push('Secure');
  res.setHeader('Set-Cookie', flags.join('; '));
}

export function clearSessionCookie(res) {
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
}

// Barcha himoyalangan admin API so'rovlari uchun ruxsat tekshiruvi
export function requireAdmin(req, res) {
  try {
    const cookies = parseCookies(req);
    const session = verifySessionToken(cookies[COOKIE_NAME]);
    if (!session) {
      res.status(401).json({ error: 'Unauthorized' });
      return null;
    }
    return session;
  } catch {
    res.status(500).json({ error: 'Auth configuration error' });
    return null;
  }
}
