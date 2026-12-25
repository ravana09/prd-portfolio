import { existsSync } from 'node:fs';
import path from 'node:path';
import { loadEnv } from 'vite';
import { handleContact } from './contact.js';
import { nodeMailer } from './nodeMailer.js';

const MAX_BYTES = 20_000;

async function readJson(req) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > MAX_BYTES) return null;
  }
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// Makes /api/contact work with "npm run dev" and "npm run preview", using the same code as production.
export function contactApi() {
  let env = process.env;
  const use = (server) => {
    server.middlewares.use('/api/contact', async (req, res) => {
      const body = req.method === 'POST' ? await readJson(req) : null;
      const { status, json } = await handleContact({ method: req.method, headers: req.headers, body, ip: req.socket.remoteAddress }, env, nodeMailer(env));
      res.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(json));
    });
  };
  return {
    name: 'contact-api',
    configResolved: (config) => {
      env = { ...loadEnv(config.mode, config.root, ''), ...process.env };
    },
    configureServer: use,
    configurePreviewServer: (server) => {
      use(server);
      // Serve /projects from dist/projects/index.html, and dist/404.html for unknown addresses, like the real host.
      const dist = path.resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use((req, res, next) => {
        const { pathname } = new URL(req.url, 'http://localhost');
        if (path.extname(pathname) || pathname === '/') return next();
        const page = path.posix.join(pathname, 'index.html');
        const found = existsSync(path.join(dist, page));
        if (!found) res.statusCode = 404;
        req.url = found ? page : '/404.html';
        return next();
      });
    },
  };
}
