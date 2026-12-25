import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { headTags } from './lib/seo.js';
import { matchRoute, pageRoutes } from './routes.js';

export { pageRoutes };

export function render(path, siteUrl) {
  const route = matchRoute(path);
  return { html: renderToString(<App route={route} />), head: headTags(route, siteUrl) };
}
