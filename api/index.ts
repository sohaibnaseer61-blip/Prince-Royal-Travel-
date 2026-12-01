import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { registerApiRoutes } from '../server/routes.ts';
import { securityHeadersMiddleware } from '../server/security.ts';

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(securityHeadersMiddleware);
app.use('/api/admin/upload', express.json({ limit: '3mb' }));
app.use(express.json({ limit: '100kb' }));

app.use((err: Error & { status?: number; type?: string }, _req: Request, res: Response, next: NextFunction) => {
  if (err && (err.type === 'entity.parse.failed' || err.status === 400)) {
    res.status(400).json({ error: 'Malformed JSON request payload.' });
    return;
  }
  if (err && err.type === 'entity.too.large') {
    res.status(413).json({ error: 'Request payload exceeds allowed size limit.' });
    return;
  }
  next(err);
});

registerApiRoutes(app);

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[Vercel API Error]', err);
  if (!res.headersSent) {
    res.status(500).json({ error: 'An unexpected server error occurred. Please try again.' });
  }
});

export default app;
