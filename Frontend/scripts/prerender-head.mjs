/**
 * Exécuté après `vite build` : écrit un HTML par page publique, avec SES balises
 * (titre, description, canonical, Open Graph), au lieu du même index.html partout.
 *
 * Sans ça, le HTML brut de toutes les pages était identique : Google voyait des
 * doublons et les aperçus de liens affichaient toujours l'accueil.
 *
 * Écrit aussi :
 *  - private.html : pages de compte et d'administration, en noindex. Elles ne
 *    sont PAS bloquées dans robots.txt : Google doit pouvoir lire le noindex.
 *  - 404.html : servie par nginx avec un vrai statut 404.
 *
 * Écrit aussi le sitemap. Source des pages : src/config/seo-routes.json, plus un
 * article de wiki par entrée de src/data/wiki.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const START = '<!--SEO:START-->';
const END = '<!--SEO:END-->';

const { siteUrl, siteName, ogImage, routes } = JSON.parse(
  await readFile(join(ROOT, 'src/config/seo-routes.json'), 'utf8')
);

// Vite sait lire les données TypeScript du wiki et du site, Node seul non.
const vite = await createServer({ root: ROOT, server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true }, logLevel: 'error' });
try {
  const { CATEGORIES } = await vite.ssrLoadModule('/src/data/wiki/index.ts');
  const { MC_VERSION, SERVER_IP } = await vite.ssrLoadModule('/src/data/site.ts');
  for (const seo of Object.values(routes)) {
    seo.description = seo.description.replace('{MC_VERSION}', MC_VERSION).replace('{SERVER_IP}', SERVER_IP);
  }
  for (const article of CATEGORIES.flatMap((c) => c.articles)) {
    routes[`/wiki/${article.slug}`] = { title: `${article.titre} · Wiki | ${siteName}`, description: article.resume };
  }
} finally {
  await vite.close();
}

const template = await readFile(join(DIST, 'index.html'), 'utf8');
const start = template.indexOf(START);
const end = template.indexOf(END);
if (start === -1 || end === -1) throw new Error(`Marqueurs ${START} / ${END} introuvables dans index.html`);

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function page({ title, description, url, noindex }) {
  const tags = [
    `<title>${esc(title)}</title>`,
    description && `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}" />`,
    url && `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="fr_FR" />`,
    `<meta property="og:site_name" content="${esc(siteName)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    description && `<meta property="og:description" content="${esc(description)}" />`,
    url && `<meta property="og:url" content="${esc(url)}" />`,
    ogImage && `<meta property="og:image" content="${esc(ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`
  ].filter(Boolean).map((t) => `    ${t.replace(/^<(\w+)/, '<$1 data-seo-static')}`);
  return `${template.slice(0, start)}\n${tags.join('\n')}\n${template.slice(end + END.length)}`;
}

for (const [path, seo] of Object.entries(routes)) {
  const dir = path === '/' ? DIST : join(DIST, path.slice(1));
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), page({ ...seo, url: `${siteUrl}${path}` }));
}
const urls = Object.keys(routes).map((path) => `  <url>\n    <loc>${siteUrl}${path}</loc>\n  </url>`);
await writeFile(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
);
await writeFile(join(DIST, 'private.html'), page({ title: siteName, noindex: true }));
await writeFile(join(DIST, '404.html'), page({ title: `Page introuvable | ${siteName}`, noindex: true }));

console.log(`SEO : ${Object.keys(routes).length} pages, private.html et 404.html écrits.`);
