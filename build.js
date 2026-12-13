// Build the static site into ./dist. Usage: node build.js
// No dependencies needed. To add a calculator, add a file in src/pages/ and rebuild.
const fs = require('fs');
const path = require('path');
const cfg = require('./src/config');
const { render, pageUrl } = require('./src/layout');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');
const write = (rel, data) => {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
};

fs.rmSync(DIST, { recursive: true, force: true });

// 1. Collect calculators
const pagesDir = path.join(ROOT, 'src', 'pages');
const tools = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.js'))
  .map((f) => require(path.join(pagesDir, f)))
  .sort((a, b) => a.order - b.order);

// 2. Render calculators and static pages
const statics = require('./src/static-pages')(tools);
const all = [...statics, ...tools];
const seen = new Set();
for (const p of all) {
  if (seen.has(p.slug)) throw new Error('Duplicate slug: ' + p.slug);
  seen.add(p.slug);
  if (p.description.length > 165) console.warn(`! Description long (${p.description.length}): ${p.slug}`);
  const out = p.file || (p.slug ? `${p.slug}/index.html` : 'index.html');
  write(out, render(p, tools));
}

// 3. Assets
const assets = path.join(ROOT, 'src', 'assets');
for (const f of fs.readdirSync(assets)) {
  let data = fs.readFileSync(path.join(assets, f), 'utf8');
  if (f.endsWith('.css')) data = data.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n');
  write('assets/' + f, data);
}

// 4. SEO and platform files
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b5cff"/><stop offset="1" stop-color="#00b3a4"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M14 44a19 19 0 1 1 36 0"/><path d="M32 38l9-9"/></g><circle cx="32" cy="38" r="4" fill="#fff"/></svg>`;
write('favicon.svg', favicon);

const urls = all.filter((p) => p.sitemap !== false && !p.noindex);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${pageUrl(p.slug)}</loc><lastmod>${cfg.lastUpdated}</lastmod></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${cfg.url}/sitemap.xml\n`);
write('site.webmanifest', JSON.stringify({ name: cfg.name, short_name: cfg.name, start_url: '/', display: 'standalone', background_color: '#ffffff', theme_color: cfg.themeColor, icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }] }, null, 2));
if (cfg.adsenseClient) write('ads.txt', `google.com, ${cfg.adsenseClient.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`);

// Cloudflare Pages / Netlify headers: caching + basic security
write('_headers', `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/*.html
  Cache-Control: public, max-age=0, must-revalidate
`);

console.log(`Built ${all.length} pages (${tools.length} calculators) into dist/`);
