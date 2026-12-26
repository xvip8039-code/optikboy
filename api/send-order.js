// Vercel Serverless Function: Buyurtmani PostgreSQL bazasiga saqlash va Telegram Bot API ga yuborish
import { ensureSchema } from './_db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name = '', phone = '', message = '', productId = '', productName = '', price = 0, website = '' } = req.body || {};

  // Honeypot tekshiruvi (botlardan himoya)
  if (website) {
    return res.status(200).json({ ok: true });
  }

  const cleanName = String(name).trim();
  const cleanPhone = String(phone).trim();
  const cleanMessage = String(message).trim();
  const digits = cleanPhone.replace(/\D/g, '');
  if (cleanName.length < 2 || digits.length < 9 || digits.length > 15 || cleanMessage.length < 3) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  let savedToDb = false;
  if (process.env.DATABASE_URL) {
    try {
      const db = await ensureSchema();
      await db.query(
        `INSERT INTO orders (customer_name, phone, product_id, product_name, price, message, status)
         VALUES ($1, $2, $3, $4, $5, $6, 'new')`,
        [cleanName, cleanPhone, String(productId || ''), String(productName || productId || ''), Math.round(Number(price) || 0), cleanMessage],
      );
      savedToDb = true;
    } catch {
      return res.status(500).json({ error: 'Database error' });
    }
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (token && chatId) {
    const text = [
      'YANGI BUYURTMA — PREMIUM GLASSES',
      `Ism: ${cleanName}`,
      `Telefon: ${cleanPhone}`,
      `Mahsulot: ${productName || productId || 'Tanlanmagan'}`,
      `Narx: ${Number(price) > 0 ? `${Number(price).toLocaleString('ru-RU')} so‘m` : 'Kelishiladi'}`,
      `Xabar: ${cleanMessage}`,
    ].join('\n');

    try {
      const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text }),
      });
      if (!tgRes.ok && !savedToDb) {
        return res.status(502).json({ error: 'Telegram API error' });
      }
    } catch {
      if (!savedToDb) return res.status(502).json({ error: 'Network error' });
    }
  } else if (!savedToDb) {
    return res.status(500).json({ error: 'Server configuration missing' });
  }

  return res.status(200).json({ ok: true });
}
