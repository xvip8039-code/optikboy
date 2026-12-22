// PostgreSQL ulanishi va boshlang‘ich jadvallar (Vercel Serverless Functions uchun)
import { Pool } from 'pg';
import { hashPassword } from './_auth.js';

let pool;
let schemaReady = false;

export function getPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL environment variable is not set');
  }
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_URL.includes('localhost') || process.env.DATABASE_URL.includes('127.0.0.1')
        ? false
        : { rejectUnauthorized: false },
    });
  }
  return pool;
}

export async function ensureSchema() {
  const db = getPool();
  if (schemaReady) return db;

  await db.query(`
    CREATE TABLE IF NOT EXISTS admins (
      id SERIAL PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      shape TEXT NOT NULL,
      frame TEXT NOT NULL,
      lens TEXT NOT NULL,
      price INTEGER NOT NULL,
      image TEXT NOT NULL,
      text_uz TEXT NOT NULL,
      text_ru TEXT NOT NULL,
      text_en TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      product_id TEXT,
      product_name TEXT,
      price INTEGER DEFAULT 0,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  // Agar adminlar jadvali bo'sh bo'lsa, .env dagi ADMIN_USERNAME va ADMIN_PASSWORD dan xeshlab yaratadi
  const { rows } = await db.query('SELECT COUNT(*)::int AS count FROM admins');
  if (rows[0].count === 0 && process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD) {
    const hashed = hashPassword(process.env.ADMIN_PASSWORD);
    await db.query(
      'INSERT INTO admins (username, password_hash) VALUES ($1, $2) ON CONFLICT (username) DO NOTHING',
      [process.env.ADMIN_USERNAME.trim(), hashed],
    );
  }

  schemaReady = true;
  return db;
}
