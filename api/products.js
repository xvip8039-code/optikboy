// GET /api/products — bazadagi mahsulotlar ro‘yxatini qaytaradi
import { ensureSchema } from './_db.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const db = await ensureSchema();
    const { rows } = await db.query('SELECT * FROM products ORDER BY created_at DESC');
    const items = rows.map((r) => ({
      id: r.id,
      name: r.name,
      category: r.category,
      shape: r.shape,
      frame: r.frame,
      lens: r.lens,
      price: Number(r.price),
      image: r.image,
      text: { uz: r.text_uz, ru: r.text_ru, en: r.text_en },
    }));
    return res.status(200).json({ items });
  } catch {
    return res.status(500).json({ error: 'Database error' });
  }
}
