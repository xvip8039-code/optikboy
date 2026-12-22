// Vercel Serverless Function: Telegram Bot API orqali buyurtma yuborish
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name = '', phone = '', message = '', productId = '', website = '' } = req.body || {};

  // Honeypot tekshiruvi (botlardan himoya)
  if (website) {
    return res.status(200).json({ ok: true });
  }

  const digits = String(phone).replace(/\D/g, '');
  if (String(name).trim().length < 2 || digits.length < 9 || digits.length > 15 || String(message).trim().length < 3) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return res.status(500).json({ error: 'Server configuration missing' });
  }

  const text = [
    'YANGI BUYURTMA — PREMIUM GLASSES',
    `Ism: ${String(name).trim()}`,
    `Telefon: ${String(phone).trim()}`,
    `Mahsulot: ${productId || 'Tanlanmagan'}`,
    `Xabar: ${String(message).trim()}`,
  ].join('\n');

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    if (!tgRes.ok) {
      return res.status(502).json({ error: 'Telegram API error' });
    }
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'Network error' });
  }
}
