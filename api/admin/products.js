// Admin mahsulotlar CRUD API (GET, POST, PUT, DELETE) — faqat avtorizatsiyadan o‘tgan admin uchun
import { ensureSchema } from '../_db.js';
import { requireAdmin } from '../_auth.js';

export default async function handler(req, res) {
  const session = requireAdmin(req, res);
  if (!session) return undefined;

  try {
    const db = await ensureSchema();

    if (req.method === 'GET') {
      const { rows } = await db.query('SELECT * FROM products ORDER BY created_at DESC');
      return res.status(200).json({ items: rows });
    }

    if (req.method === 'POST' || req.method === 'PUT') {
      const {
        id = `p-${Date.now()}`,
        name = '',
        category = 'sun',
        shape = 'round',
        frame = '#111827',
        lens = '#bfe3ff',
        price = 0,
        image = '/images/product-aviator.jpg',
        text_uz = '',
        text_ru = '',
        text_en = '',
      } = req.body || {};

      if (!String(name).trim() || Number(price) <= 0) {
        return res.status(400).json({ error: 'Name and positive price are required' });
      }

      const cleanId = String(id).trim() || `p-${Date.now()}`;
      await db.query(
        `INSERT INTO products (id, name, category, shape, frame, lens, price, image, text_uz, text_ru, text_en)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
         ON CONFLICT (id) DO UPDATE SET
           name = EXCLUDED.name,
           category = EXCLUDED.category,
           shape = EXCLUDED.shape,
           frame = EXCLUDED.frame,
           lens = EXCLUDED.lens,
           price = EXCLUDED.price,
           image = EXCLUDED.image,
           text_uz = EXCLUDED.text_uz,
           text_ru = EXCLUDED.text_ru,
           text_en = EXCLUDED.text_en`,
        [
          cleanId,
          String(name).trim(),
          String(category),
          String(shape),
          String(frame),
          String(lens),
          Math.round(Number(price)),
          String(image).trim() || '/images/product-aviator.jpg',
          String(text_uz).trim(),
          String(text_ru).trim() || String(text_uz).trim(),
          String(text_en).trim() || String(text_uz).trim(),
        ],
      );
      return res.status(200).json({ ok: true, id: cleanId });
    }

    if (req.method === 'DELETE') {
      const id = req.query?.id || req.body?.id;
      if (!id) return res.status(400).json({ error: 'Missing id' });
      await db.query('DELETE FROM products WHERE id = $1', [String(id)]);
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch {
    return res.status(500).json({ error: 'Database error' });
  }
}
