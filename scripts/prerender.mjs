// Post-build step. Runs after `vite build` and the SSR build of
// src/entry-server.jsx. For every language it writes a fully rendered HTML
// page, then writes the CV PDFs, a plain-text resume and llms.txt, all from
// src/data/cvData.js, so the site, the CV and machine readers stay in sync.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { SITE_URL: SITE, renderPage, renderCVs, buildJsonLd, buildResumeText, buildLlmsTxt } = await import(
  pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href
);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const PAGES = [
  { lng: 'en', dir: '', htmlLang: 'en', ogLocale: 'en_US', url: `${SITE}/` },
  { lng: 'pt-BR', dir: 'pt', htmlLang: 'pt-BR', ogLocale: 'pt_BR', url: `${SITE}/pt/` },
];

const template = await readFile(path.join(dist, 'index.html'), 'utf8');

for (const page of PAGES) {
  const { html, t } = await renderPage(page.lng);
  const title = esc(t('seo.title'));
  const description = esc(t('seo.description'));
  const lang = page.lng.startsWith('pt') ? 'pt' : 'en';

  const out = template
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
    .replace(/<html lang="[^"]*">/, `<html lang="${page.htmlLang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${description}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${description}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${description}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${page.url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${page.url}`)
    .replace(/(<meta property="og:locale" content=")[^"]*/, `$1${page.ogLocale}`)
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${JSON.stringify(buildJsonLd(lang, page.url))}</script>`,
    );

  if (out.includes('<div id="root"></div>')) throw new Error(`prerender failed for ${page.lng}`);
  const dir = path.join(dist, page.dir);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), out);
  console.log(`prerendered ${page.dir || '/'} (${page.lng})`);
}

await renderCVs(dist);
await writeFile(path.join(dist, 'resume.txt'), buildResumeText('en'));
await writeFile(path.join(dist, 'curriculo.txt'), buildResumeText('pt'));
await writeFile(path.join(dist, 'llms.txt'), buildLlmsTxt());
const today = new Date().toISOString().slice(0, 10);
const alt = `
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/" />
    <xhtml:link rel="alternate" hreflang="pt-BR" href="${SITE}/pt/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/" />`;
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${SITE}/</loc><lastmod>${today}</lastmod>${alt}
  </url>
  <url><loc>${SITE}/pt/</loc><lastmod>${today}</lastmod>${alt}
  </url>
  <url><loc>${SITE}/Ulpio-Netto-Resume.pdf</loc><lastmod>${today}</lastmod></url>
  <url><loc>${SITE}/Ulpio-Netto-Curriculo.pdf</loc><lastmod>${today}</lastmod></url>
</urlset>
`,
);
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('wrote CV PDFs, resume.txt, curriculo.txt, llms.txt, sitemap.xml, robots.txt');
