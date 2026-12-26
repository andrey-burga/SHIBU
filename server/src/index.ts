import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import multer from 'multer';
import { ensureDatabaseSchema } from './db/schema';
import { authRouter } from './routes/auth';
import { healthRouter } from './routes/health';
import { projectsRouter } from './routes/projects';
import { uploadRouter } from './routes/upload';

const app = express();
const PORT = Number(process.env.PORT) || 3001;
const isProduction = process.env.NODE_ENV === 'production';

// Trust Render's reverse proxy so Secure cookies work correctly
app.set('trust proxy', 1);

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        callback(null, true);
        return;
      }
      const cleanOrigin = origin.replace(/\/+$/, '');
      if (allowedOrigins.includes(cleanOrigin)) {
        callback(null, true);
        return;
      }
      if (!isProduction && allowedOrigins.length === 0) {
        callback(null, true);
        return;
      }
      callback(new Error('Origen no autorizado por CORS.'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(cookieParser());
app.use(express.json({ limit: '5mb' }));

app.use('/api', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/projects', projectsRouter);
app.use('/api', uploadRouter);

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Ruta API no encontrada.' });
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof multer.MulterError) {
    res.status(400).json({ error: `Error al subir archivo: ${err.message}` });
    return;
  }

  if (err instanceof Error && err.message.startsWith('Tipo de archivo')) {
    res.status(400).json({ error: err.message });
    return;
  }

  if (err instanceof Error && err.message.includes('CORS')) {
    res.status(403).json({ error: err.message });
    return;
  }

  console.error('Error en servidor SHIBUI:', err);
  res.status(500).json({ error: 'Error interno del servidor.' });
});

async function bootstrap(): Promise<void> {
  try {
    await ensureDatabaseSchema();
  } catch (err) {
    console.error('No se pudo inicializar el esquema de Neon DB al arrancar:', err);
  }

  app.listen(PORT, () => {
    console.log(`SHIBUI API escuchando en puerto ${PORT}`);
  });
}

void bootstrap();
