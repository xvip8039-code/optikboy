// POST /api/auth/login — bazadagi xeshlangan parol orqali adminni tekshiradi
import { ensureSchema } from '../_db.js';
import { setSessionCookie, signSession, verifyPassword } from '../_auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { username = '', password = '' } = req.body || {};
  const cleanUser = String(username).trim();
  if (!cleanUser || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  try {
    const db = await ensureSchema();
    const { rows } = await db.query('SELECT username, password_hash FROM admins WHERE username = $1 LIMIT 1', [cleanUser]);
    const admin = rows[0];
    if (!admin || !verifyPassword(String(password), admin.password_hash)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = signSession(admin.username);
    setSessionCookie(res, token);
    return res.status(200).json({ ok: true, user: { username: admin.username } });
  } catch {
    return res.status(500).json({ error: 'Database or server error' });
  }
}
