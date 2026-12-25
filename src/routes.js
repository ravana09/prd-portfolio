import { projects } from './data/projects.js';

export const pageRoutes = ['/', '/projects', ...projects.map((project) => `/projects/${project.slug}`), '/resume'];

export function matchRoute(pathname) {
  const path = pathname.replace(/\/(index\.html)?$/, '') || '/';
  if (path === '/') return { page: 'home', path };
  if (path === '/projects') return { page: 'projects', path };
  if (path === '/resume') return { page: 'resume', path };
  const slug = path.match(/^\/projects\/([\w-]+)$/)?.[1];
  const project = projects.find((item) => item.slug === slug);
  return project ? { page: 'case', path, project } : { page: 'notFound', path };
}
