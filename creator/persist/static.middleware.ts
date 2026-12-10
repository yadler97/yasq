import fs from 'node:fs';
import type http from 'node:http';
import path from 'node:path';
import type { Connect } from 'vite';

import { paths } from './paths.js';

export function registerStaticMiddlewares(server: { middlewares: Connect.Server }) {
  server.middlewares.use(
    '/music',
    (req: http.IncomingMessage, res: http.ServerResponse, next: Connect.NextFunction) => {
      const filePath = path.join(paths.musicDir, req.url || '');
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        return fs.createReadStream(filePath).pipe(res);
      }
      next();
    }
  );

  server.middlewares.use(
    '/covers',
    (req: http.IncomingMessage, res: http.ServerResponse, next: Connect.NextFunction) => {
      const filePath = path.join(paths.coversDir, req.url || '');
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        return fs.createReadStream(filePath).pipe(res);
      }
      next();
    }
  );
}
