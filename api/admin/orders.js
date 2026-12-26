// Admin buyurtmalar API (GET, PATCH, DELETE) — faqat avtorizatsiyadan o‘tgan admin uchun
import { ensureSchema } from '../_db.js';
import { requireAdmin } from '../_auth.js';

const VALID_STATUSES = ['new', 'preparing', 'delivered', 'cancelled'];

export default async function handler(req, res) {
  const session = requireAdmin(req, res);
  if (!session) return undefined;

  try {
    const db = await ensureSchema();

    if (req.method === 'GET') {
      const { rows } = await db.query('SELECT * FROM orders ORDER BY created_at DESC');
      return res.status(200).json({ items: rows });
    }

    if (req.method === 'PATCH') {
      const { id, status } = req.body || {};
      if (!id || !VALID_STATUSES.includes(status)) {
        return res.status(400).json({ error: 'Invalid order id or status' });
      }
      await db.query('UPDATE orders SET status = $1 WHERE id = $2', [status, Number(id)]);
      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      const id = req.query?.id || req.body?.id;
      if (!id) return res.status(400).json({ error: 'Missing id' });
      await db.query('DELETE FROM orders WHERE id = $1', [Number(id)]);
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch {
    return res.status(500).json({ error: 'Database error' });
  }
}
