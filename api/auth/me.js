// GET /api/auth/me — joriy admin sessiyasini serverda tekshiradi
import { requireAdmin } from '../_auth.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const session = requireAdmin(req, res);
  if (!session) return undefined;
  return res.status(200).json({ authenticated: true, user: { username: session.username } });
}
