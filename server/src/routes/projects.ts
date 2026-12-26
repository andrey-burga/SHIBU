import { Router } from 'express';
import { requireAuth } from '../auth/session';
import { pool } from '../db/pool';
import type { ProjectFormat, ProjectRow } from '../types';

export const projectsRouter = Router();

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isValidFormat(value: unknown): value is ProjectFormat {
  return value === '4:5' || value === '9:16';
}

function sanitizeThumbnailUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return trimmed.slice(0, 1000);
    }
  } catch {
    return null;
  }
  return null;
}

projectsRouter.use(requireAuth);

projectsRouter.get('/', async (req, res, next) => {
  try {
    const result = await pool.query<ProjectRow>(
      `
        SELECT id, user_id, title, format, data, thumbnail_url, updated_at, created_at
        FROM projects
        WHERE user_id = $1
        ORDER BY updated_at DESC;
      `,
      [req.user!.id]
    );
    res.status(200).json({ projects: result.rows });
  } catch (err) {
    next(err);
  }
});

projectsRouter.post('/', async (req, res, next) => {
  try {
    const titleRaw = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
    const title = titleRaw.slice(0, 160) || 'Carrusel sin título';
    const format = req.body?.format;
    const data = req.body?.data;
    const thumbnailUrl = sanitizeThumbnailUrl(req.body?.thumbnail_url);

    if (!isValidFormat(format)) {
      res.status(400).json({ error: "Formato inválido. Usa '4:5' o '9:16'." });
      return;
    }

    if (data !== undefined && (typeof data !== 'object' || data === null || Array.isArray(data))) {
      res.status(400).json({ error: 'El campo data debe ser un objeto JSON.' });
      return;
    }

    const result = await pool.query<ProjectRow>(
      `
        INSERT INTO projects (user_id, title, format, data, thumbnail_url)
        VALUES ($1, $2, $3, $4::jsonb, $5)
        RETURNING id, user_id, title, format, data, thumbnail_url, updated_at, created_at;
      `,
      [req.user!.id, title, format, JSON.stringify(data || {}), thumbnailUrl]
    );

    res.status(201).json({ project: result.rows[0] });
  } catch (err) {
    next(err);
  }
});

projectsRouter.put('/:id', async (req, res, next) => {
  try {
    const projectId = req.params.id;
    if (!UUID_RE.test(projectId)) {
      res.status(400).json({ error: 'ID de proyecto inválido.' });
      return;
    }

    const existingResult = await pool.query<ProjectRow>(
      `
        SELECT id, user_id, title, format, data, thumbnail_url, updated_at, created_at
        FROM projects
        WHERE id = $1 AND user_id = $2
        LIMIT 1;
      `,
      [projectId, req.user!.id]
    );

    const existing = existingResult.rows[0];
    if (!existing) {
      res.status(404).json({ error: 'Proyecto no encontrado.' });
      return;
    }

    const nextTitle =
      typeof req.body?.title === 'string' && req.body.title.trim()
        ? req.body.title.trim().slice(0, 160)
        : existing.title;

    const nextFormat =
      req.body?.format !== undefined
        ? isValidFormat(req.body.format)
          ? req.body.format
          : null
        : existing.format;

    if (!nextFormat) {
      res.status(400).json({ error: "Formato inválido. Usa '4:5' o '9:16'." });
      return;
    }

    let nextData = existing.data;
    if (req.body?.data !== undefined) {
      if (typeof req.body.data !== 'object' || req.body.data === null || Array.isArray(req.body.data)) {
        res.status(400).json({ error: 'El campo data debe ser un objeto JSON.' });
        return;
      }
      nextData = req.body.data as Record<string, unknown>;
    }

    const nextThumb =
      req.body?.thumbnail_url !== undefined
        ? sanitizeThumbnailUrl(req.body.thumbnail_url)
        : existing.thumbnail_url;

    const updated = await pool.query<ProjectRow>(
      `
        UPDATE projects
        SET title = $1,
            format = $2,
            data = $3::jsonb,
            thumbnail_url = $4,
            updated_at = NOW()
        WHERE id = $5 AND user_id = $6
        RETURNING id, user_id, title, format, data, thumbnail_url, updated_at, created_at;
      `,
      [nextTitle, nextFormat, JSON.stringify(nextData), nextThumb, projectId, req.user!.id]
    );

    res.status(200).json({ project: updated.rows[0] });
  } catch (err) {
    next(err);
  }
});

projectsRouter.delete('/:id', async (req, res, next) => {
  try {
    const projectId = req.params.id;
    if (!UUID_RE.test(projectId)) {
      res.status(400).json({ error: 'ID de proyecto inválido.' });
      return;
    }

    const deleted = await pool.query<{ id: string }>(
      `
        DELETE FROM projects
        WHERE id = $1 AND user_id = $2
        RETURNING id;
      `,
      [projectId, req.user!.id]
    );

    if (deleted.rowCount === 0) {
      res.status(404).json({ error: 'Proyecto no encontrado.' });
      return;
    }

    res.status(200).json({ ok: true, id: projectId });
  } catch (err) {
    next(err);
  }
});
