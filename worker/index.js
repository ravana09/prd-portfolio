// Cloudflare runs this only for /api/* (see run_worker_first in wrangler.jsonc).
// Every other address is served straight from the prerendered files in dist.
import { handleContact } from '../server/contact.js';
import { workerMailer } from '../server/workerMailer.js';

const MAX_BYTES = 20_000;

async function readJson(request) {
  const raw = await request.text();
  if (raw.length > MAX_BYTES) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname !== '/api/contact') {
      const page = await env.ASSETS.fetch(new URL('/404', request.url));
      return new Response(page.body, { status: 404, headers: page.headers });
    }

    const body = request.method === 'POST' ? await readJson(request) : null;
    const { status, json: result } = await handleContact(
      {
        method: request.method,
        headers: Object.fromEntries(request.headers),
        body,
        ip: request.headers.get('cf-connecting-ip') ?? 'unknown',
      },
      env,
      workerMailer(env),
    );
    return json(status, result);
  },
};
