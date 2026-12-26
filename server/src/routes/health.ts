import { Router } from 'express';
import { checkDatabaseHealth } from '../db/pool';

export const healthRouter = Router();

healthRouter.get('/health', async (_req, res) => {
  const dbConnected = await checkDatabaseHealth();
  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? 'ok' : 'degraded',
    database: dbConnected ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});
