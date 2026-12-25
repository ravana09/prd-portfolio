// Turns the built app into one finished HTML file per page, with the CSS inside it.
// A visitor sees the page as soon as this single file arrives, before any JavaScript runs.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { loadEnv } from 'vite';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const env = { ...loadEnv('production', root, ''), ...process.env };
const vercelUrl = env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
const siteUrl = (env.SITE_URL || vercelUrl || '').replace(/\/+$/, '');

const { render, pageRoutes } = await import(new URL('../.ssr/entry-server.js', import.meta.url));

let template = await readFile(path.join(dist, 'index.html'), 'utf8');
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
if (!cssLink) throw new Error('No stylesheet found in dist/index.html.');
const css = (await readFile(path.join(dist, cssLink[1]), 'utf8')).trim();
if (!/<script type="module"[^>]*src=/.test(template)) throw new Error('No script found in dist/index.html.');
template = template
  .replace(cssLink[0], () => `<style>${css}</style>`)
  // Load the JavaScript right after the first paint, so it can never delay it.
  .replace(
    /<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/,
    (_, src) => `<script type="module">requestAnimationFrame(() => setTimeout(() => import('${src}')))</script>`,
  )
  .replace(
    '</body>',
    '<script type="speculationrules">{"prerender":[{"where":{"or":[{"href_matches":"/projects*"},{"href_matches":"/projects/*"},{"href_matches":"/resume"}]},"eagerness":"moderate"}]}</script>\n  </body>',
  );

// Home page: hold the opening animation until the photo is ready, but never longer than 1.5 seconds.
const waitForPhoto = `<script>{
      const page = document.documentElement.classList;
      const photo = document.querySelector('.figure img');
      const start = () => page.remove('wait');
      if (!photo.complete) {
        page.add('wait');
        photo.addEventListener('load', start);
        photo.addEventListener('error', start);
        setTimeout(start, 1500);
      }
    }</script>`;

async function writePage(route, file) {
  const { html, head } = render(route, siteUrl);
  let page = template.replace('<!--head-->', () => head).replace('<!--app-->', () => html);
  if (route === '/') page = page.replace('</body>', () => `${waitForPhoto}\n  </body>`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, page);
  console.log(`${route.padEnd(30)} ${(gzipSync(page).length / 1024).toFixed(1)} KB gzipped`);
}

for (const route of pageRoutes) await writePage(route, path.join(dist, route, 'index.html'));
await writePage('/404', path.join(dist, '404.html'));

const robots = ['User-agent: *', 'Allow: /', 'Disallow: /api/'];
if (siteUrl) {
  const urls = pageRoutes.map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`).join('\n');
  await writeFile(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  robots.push(`Sitemap: ${siteUrl}/sitemap.xml`);
} else {
  console.warn('\nSITE_URL is not set, so canonical links, the share image and sitemap.xml were left out. Set it in .env before you go live.');
}
await writeFile(path.join(dist, 'robots.txt'), robots.join('\n') + '\n');
await rm(path.join(root, '.ssr'), { recursive: true, force: true });
