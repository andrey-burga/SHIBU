import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import { pool } from '../db/pool';
import type { PublicUser } from '../types';

export const SESSION_COOKIE_NAME = 'shibui_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

const FALLBACK_SECRET = crypto.randomBytes(32).toString('hex');
let warnedMissingSecret = false;

function getSessionSecret(): string {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  if (!warnedMissingSecret) {
    warnedMissingSecret = true;
    console.warn(
      'SESSION_SECRET no está definida (o es demasiado corta); se usa una clave temporal en memoria.'
    );
  }
  return FALLBACK_SECRET;
}

interface SessionPayload {
  sub: string;
  exp: number;
}

function signPayload(encodedPayload: string): string {
  return crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
}

export function createSessionToken(userId: string): string {
  const payload: SessionPayload = {
    sub: userId,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = signPayload(encoded);
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token || typeof token !== 'string') return null;

  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;

  const encoded = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!encoded || !sig) return null;

  const expectedSig = signPayload(encoded);
  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload;
    if (!parsed || typeof parsed.sub !== 'string' || typeof parsed.exp !== 'number') {
      return null;
    }
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function setSessionCookie(res: Response, userId: string): void {
  const token = createSessionToken(userId);
  const isProd = process.env.NODE_ENV === 'production';

  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL_MS,
  });
}

export function clearSessionCookie(res: Response): void {
  const isProd = process.env.NODE_ENV === 'production';
  res.clearCookie(SESSION_COOKIE_NAME, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
  });
}

function getAllowedOrigins(): string[] {
  const raw = process.env.CORS_ORIGIN || '';
  return raw
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);
}

/**
 * Verifies request Origin header against allowlist / host on cookie-authenticated mutations.
 */
export function verifyMutationOrigin(req: Request): boolean {
  const method = req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return true;
  }

  const origin = req.headers.origin;
  if (!origin) return true; // non-browser clients (curl/server-to-server)

  const normalizedOrigin = origin.replace(/\/+$/, '');
  const allowedOrigins = getAllowedOrigins();
  if (allowedOrigins.includes(normalizedOrigin)) {
    return true;
  }

  try {
    const originHost = new URL(normalizedOrigin).host;
    const reqHost = (req.headers['x-forwarded-host'] as string | undefined) || req.headers.host;
    if (reqHost && originHost === reqHost.split(',')[0].trim()) {
      return true;
    }
  } catch {
    return false;
  }

  return process.env.NODE_ENV !== 'production' && allowedOrigins.length === 0;
}

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  if (!verifyMutationOrigin(req)) {
    res.status(403).json({ error: 'Origen de solicitud no permitido.' });
    return;
  }

  const token = req.cookies?.[SESSION_COOKIE_NAME] as string | undefined;
  const payload = verifySessionToken(token);
  if (!payload) {
    res.status(401).json({ error: 'No autenticado.' });
    return;
  }

  try {
    const result = await pool.query<PublicUser>(
      `
        SELECT id, email, name, plan, role, created_at
        FROM users
        WHERE id = $1
        LIMIT 1;
      `,
      [payload.sub]
    );

    const user = result.rows[0];
    if (!user) {
      clearSessionCookie(res);
      res.status(401).json({ error: 'Sesión inválida.' });
      return;
    }

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}
