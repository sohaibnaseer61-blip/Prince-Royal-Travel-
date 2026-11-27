import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { registerApiRoutes } from './server/routes.ts';
import { securityHeadersMiddleware } from './server/security.ts';

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();

  // Disable server fingerprint header & trust proxy headers for IP/HTTPS checks
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers across all routes
  app.use(securityHeadersMiddleware);

  // Strict JSON body limit (allows up to 3mb only on /api/admin/upload for validated image payloads)
  app.use('/api/admin/upload', express.json({ limit: '3mb' }));
  app.use(express.json({ limit: '100kb' }));

  // Reject malformed JSON cleanly without exposing stack traces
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

  // Mount API and validated upload routes
  registerApiRoutes(app);

  // Return JSON 404 for unknown /api/* paths
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (IS_PROD) {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    // Development mode: mount Vite middlewares cleanly on Express
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    // Fallback for SPA navigation
    app.get('*', async (req, res, next) => {
      try {
        const indexPath = path.resolve(process.cwd(), 'index.html');
        const template = fs.readFileSync(indexPath, 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (e) {
        next(e);
      }
    });
  }

  // Global safe error handler — never expose internal stack traces or DB details
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[Server Error]', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'An unexpected server error occurred. Please try again.' });
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Prince Royal Travel server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
