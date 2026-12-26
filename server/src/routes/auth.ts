import { Router } from 'express';
import { hashPassword, verifyPassword } from '../auth/password';
import {
  clearSessionCookie,
  requireAuth,
  setSessionCookie,
} from '../auth/session';
import { pool } from '../db/pool';
import type { PublicUser, UserPlan, UserRow } from '../types';

export const authRouter = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function toPublicUser(row: UserRow): PublicUser {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    plan: row.plan,
    role: row.role,
    created_at: row.created_at,
  };
}

authRouter.post('/register', async (req, res, next) => {
  try {
    const emailRaw = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const nameRaw = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const passwordRaw = typeof req.body?.password === 'string' ? req.body.password : '';
    const requestedPlan = req.body?.plan === 'free' ? 'free' : 'pro';

    if (!EMAIL_RE.test(emailRaw)) {
      res.status(400).json({ error: 'Introduce un correo electrónico válido.' });
      return;
    }

    if (passwordRaw.length < 8 || passwordRaw.length > 128) {
      res.status(400).json({ error: 'La contraseña debe tener entre 8 y 128 caracteres.' });
      return;
    }

    const name = nameRaw || emailRaw.split('@')[0];
    if (name.length > 100) {
      res.status(400).json({ error: 'El nombre es demasiado largo.' });
      return;
    }

    const existing = await pool.query<{ id: string }>(
      `SELECT id FROM users WHERE email = $1 LIMIT 1;`,
      [emailRaw]
    );
    if ((existing.rowCount ?? 0) > 0) {
      res.status(409).json({ error: 'Ya existe una cuenta con ese correo electrónico.' });
      return;
    }

    const passwordHash = hashPassword(passwordRaw);
    const plan: UserPlan = requestedPlan;

    const inserted = await pool.query<PublicUser>(
      `
        INSERT INTO users (email, name, password_hash, plan, role)
        VALUES ($1, $2, $3, $4, 'user')
        RETURNING id, email, name, plan, role, created_at;
      `,
      [emailRaw, name, passwordHash, plan]
    );

    const user = inserted.rows[0];
    setSessionCookie(res, user.id);
    res.status(201).json({ user });
  } catch (err) {
    next(err);
  }
});

authRouter.post('/login', async (req, res, next) => {
  try {
    const emailRaw = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const passwordRaw = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!EMAIL_RE.test(emailRaw) || !passwordRaw) {
      res.status(400).json({ error: 'Correo y contraseña requeridos.' });
      return;
    }

    const result = await pool.query<UserRow>(
      `
        SELECT id, email, name, password_hash, plan, role, created_at
        FROM users
        WHERE email = $1
        LIMIT 1;
      `,
      [emailRaw]
    );

    const row = result.rows[0];
    if (!row || !verifyPassword(passwordRaw, row.password_hash)) {
      res.status(401).json({ error: 'Credenciales inválidas.' });
      return;
    }

    setSessionCookie(res, row.id);
    res.status(200).json({ user: toPublicUser(row) });
  } catch (err) {
    next(err);
  }
});

authRouter.post('/logout', (_req, res) => {
  clearSessionCookie(res);
  res.status(200).json({ ok: true });
});

authRouter.get('/me', requireAuth, (req, res) => {
  res.status(200).json({ user: req.user });
});
