import { site } from '../data/site.js';
import { skillGroups } from '../data/skills.js';

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function describe(route) {
  switch (route.page) {
    case 'home':
      return {
        title: 'Pradeep S | Full Stack Developer (MERN) in Coimbatore',
        description: 'Pradeep S is a Full Stack Developer in Coimbatore, India with 2+ years of experience in React, Node.js, Express, MongoDB and PostgreSQL.',
      };
    case 'projects':
      return {
        title: 'Projects | Pradeep S, Full Stack Developer',
        description: 'Six full stack projects by Pradeep S: a booking platform, a steel plant ERP, a gaming hub platform, travel services and a fitness app.',
      };
    case 'resume':
      return {
        title: 'Resume | Pradeep S, MERN Full Stack Developer',
        description:
          'Resume of Pradeep S: MERN Full Stack Developer with 2+ years of experience. React, Node.js, Express, MongoDB, PostgreSQL. Download the PDF.',
      };
    case 'case':
      return { title: `${route.project.name} | Pradeep S`, description: route.project.description };
    default:
      return { title: 'Page not found | Pradeep S', description: 'This page does not exist.' };
  }
}

function structuredData(route, url) {
  const person = {
    '@type': 'Person',
    '@id': `${url}/#pradeep`,
    name: site.name,
    jobTitle: site.role,
    url: `${url}/`,
    email: `mailto:${site.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Coimbatore', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
    knowsAbout: Object.values(skillGroups).flat(),
    sameAs: [site.linkedin, site.github].filter(Boolean),
  };
  if (route.page === 'home') return [{ '@type': 'ProfilePage', url: `${url}/`, mainEntity: person }];
  if (route.page !== 'case') return [];
  return [
    { '@type': 'CreativeWork', name: route.project.name, description: route.project.description, url: url + route.path, creator: person },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${url}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${url}/projects` },
        { '@type': 'ListItem', position: 3, name: route.project.name },
      ],
    },
  ];
}

// siteUrl is empty until a real address is known. Wrong canonical links hurt SEO, so then they are left out.
export function headTags(route, siteUrl = '') {
  const { title, description } = describe(route);
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    '<meta name="theme-color" content="#F0D9CB">',
    `<meta property="og:type" content="${route.page === 'home' ? 'profile' : 'website'}">`,
    `<meta property="og:site_name" content="${escape(site.name)}">`,
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
  ];
  if (route.page === 'notFound') tags.push('<meta name="robots" content="noindex">');
  if (route.page === 'home') {
    tags.push(
      '<link rel="preload" as="image" type="image/avif" href="/images/pradeep-800.avif" imagesrcset="/images/pradeep-480.avif 480w, /images/pradeep-800.avif 800w, /images/pradeep-1600.avif 1600w" imagesizes="(max-width: 800px) 76vw, 86vh" fetchpriority="high">',
    );
  }
  if (siteUrl && route.page !== 'notFound') {
    const url = siteUrl + (route.path === '/' ? '/' : route.path);
    tags.push(
      `<link rel="canonical" href="${url}">`,
      `<meta property="og:url" content="${url}">`,
      `<meta property="og:image" content="${siteUrl}/og.jpg">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
    );
    const graph = structuredData(route, siteUrl);
    if (graph.length)
      tags.push(
        `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`,
      );
  }
  return tags.join('\n    ');
}
