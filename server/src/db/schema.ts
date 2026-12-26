import { hashPassword } from '../auth/password';
import { pool } from './pool';

export async function ensureDatabaseSchema(): Promise<void> {
  if (!process.env.DATABASE_URL) {
    console.warn('DATABASE_URL no está configurada; se omitió la creación automática de tablas.');
    return;
  }

  await pool.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto";`);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      plan TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'pro')),
      role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS projects (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      format TEXT NOT NULL CHECK (format IN ('4:5', '9:16')),
      data JSONB NOT NULL DEFAULT '{}'::jsonb,
      thumbnail_url TEXT,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_projects_user_updated
      ON projects (user_id, updated_at DESC);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS media_assets (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      url TEXT NOT NULL,
      public_id TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_media_assets_user_created
      ON media_assets (user_id, created_at DESC);
  `);

  // Optional initial admin bootstrap when env credentials are provided and no admin exists
  const adminEmail = process.env.SHIBUI_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SHIBUI_ADMIN_PASSWORD;

  if (adminEmail && adminPassword) {
    const existingAdmin = await pool.query<{ id: string }>(
      `SELECT id FROM users WHERE role = 'admin' LIMIT 1;`
    );

    if (existingAdmin.rowCount === 0) {
      const passwordHash = hashPassword(adminPassword);
      await pool.query(
        `
          INSERT INTO users (email, name, password_hash, plan, role)
          VALUES ($1, $2, $3, 'pro', 'admin')
          ON CONFLICT (email) DO NOTHING;
        `,
        [adminEmail, 'SHIBUI Admin', passwordHash]
      );
      console.log(`Usuario admin inicial creado para ${adminEmail}.`);
    }
  }
}
