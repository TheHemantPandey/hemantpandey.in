import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects } from '../src/projectsData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const SITE_URL = 'https://hemantpandey.in';

export function buildSitemapXml() {
  const today = new Date().toISOString().slice(0, 10);

  const staticRoutes = [
    { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'monthly' },
    { loc: `${SITE_URL}/projects`, priority: '0.9', changefreq: 'monthly' },
    { loc: `${SITE_URL}/profile`, priority: '0.9', changefreq: 'monthly' },
  ];

  const projectRoutes = projects.map((project) => ({
    loc: `${SITE_URL}/projects/${project.slug}`,
    priority: '0.8',
    changefreq: 'monthly',
  }));

  const urls = [...staticRoutes, ...projectRoutes]
    .map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function writeSitemap() {
  const xml = buildSitemapXml();
  const publicPath = path.join(rootDir, 'public', 'sitemap.xml');
  fs.writeFileSync(publicPath, xml, 'utf8');

  const distDir = path.join(rootDir, 'dist');
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8');
  }

  console.log(`[sitemap] Generated sitemap.xml with ${3 + projects.length} URLs`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  writeSitemap();
}
