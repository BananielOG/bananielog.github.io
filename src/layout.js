const cfg = require('./config');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pageUrl = (slug) => cfg.url + '/' + (slug ? slug + '/' : '');
const href = (slug) => '/' + (slug ? slug + '/' : '');

const ICONS = {
  fuel: '<path d="M4 20V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v15M3 20h13M7 8h5M15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/>',
  gauge: '<path d="M12 14l4-4M3.5 17a9 9 0 1 1 17 0"/><circle cx="12" cy="14" r="1.5"/>',
  loan: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v.01M18 15v.01"/>',
  tire: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  trend: '<path d="M3 7l6 6 4-4 8 8M21 11v6h-6"/>',
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 13.5h2"/>',
  engine: '<path d="M4 10h2V8h4V6h4v2h3l2 3h2v5h-2l-2 3H8l-2-3H4z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
const icon = (name, cls = 'ico') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.gauge}</svg>`;

// Ad unit. Renders nothing until AdSense is configured, so the site never shows empty boxes.
function ad(name) {
  if (!cfg.adsenseClient) return '';
  const slot = (cfg.adSlots || {})[name];
  if (!slot) return ''; // Auto ads (set in the AdSense dashboard) will still work.
  return `<div class="ad-slot" aria-label="Advertisement"><span class="ad-label">Advertisement</span>
<ins class="adsbygoogle" style="display:block" data-ad-client="${cfg.adsenseClient}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins>
<script>(adsbygoogle=window.adsbygoogle||[]).push({});</script></div>`;
}

function jsonLd(page, tools) {
  const graph = [];
  const url = pageUrl(page.slug);
  if (!page.slug) {
    graph.push({ '@type': 'WebSite', '@id': cfg.url + '/#website', url: cfg.url + '/', name: cfg.name, description: page.description, inLanguage: cfg.lang });
    graph.push({ '@type': 'Organization', '@id': cfg.url + '/#org', name: cfg.name, url: cfg.url + '/', logo: cfg.url + '/favicon.svg' });
    graph.push({ '@type': 'ItemList', itemListElement: tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: pageUrl(t.slug), name: t.h1 })) });
  } else {
    graph.push({ '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: cfg.url + '/' },
      { '@type': 'ListItem', position: 2, name: page.h1, item: url },
    ] });
  }
  if (page.type === 'tool') {
    graph.push({ '@type': 'WebApplication', name: page.h1, url, description: page.description, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } });
  }
  if (page.faq && page.faq.length) {
    graph.push({ '@type': 'FAQPage', mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })) });
  }
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
}

function header(tools) {
  const links = tools.map((t) => `<li><a href="${href(t.slug)}">${icon(t.icon)}<span><strong>${esc(t.short)}</strong><small>${esc(t.blurb)}</small></span></a></li>`).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="wrap nav">
  <a class="brand" href="/" aria-label="${cfg.name} home"><span class="logo">${icon('gauge', 'logo-ico')}</span>${cfg.name}</a>
  <button class="menu-btn" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span></span><span></span><span></span></button>
  <nav id="menu" class="menu" aria-label="Main">
    <div class="dd"><button class="dd-btn" aria-expanded="false">Calculators <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></button>
      <ul class="dd-menu">${links}</ul></div>
    <a href="/about/">About</a>
    <a href="/contact/">Contact</a>
  </nav>
</div></header>`;
}

function footer(tools) {
  const tl = tools.map((t) => `<li><a href="${href(t.slug)}">${esc(t.short)}</a></li>`).join('');
  return `<footer class="site-footer"><div class="wrap foot">
  <div class="foot-brand"><a class="brand" href="/"><span class="logo">${icon('gauge', 'logo-ico')}</span>${cfg.name}</a>
    <p>${esc(cfg.tagline)}. Fast, private and free. Calculations run in your browser.</p></div>
  <div><h2>Calculators</h2><ul>${tl}</ul></div>
  <div><h2>Company</h2><ul><li><a href="/about/">About</a></li><li><a href="/contact/">Contact</a></li><li><a href="/privacy/">Privacy Policy</a></li><li><a href="/terms/">Terms of Use</a></li></ul></div>
</div><div class="wrap foot-bottom"><p>&copy; ${new Date().getFullYear()} ${cfg.name}. Results are estimates for information only, not financial or mechanical advice.</p></div></footer>`;
}

function render(page, tools) {
  const url = pageUrl(page.slug);
  const fullTitle = page.slug ? `${page.title} | ${cfg.name}` : page.title;
  const related = (page.related || []).map((s) => tools.find((t) => t.slug === s)).filter(Boolean);
  const head = `<!DOCTYPE html>
<html lang="${cfg.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="${cfg.themeColor}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${cfg.name}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="manifest" href="/site.webmanifest">
<link rel="stylesheet" href="/assets/style.css?v=${cfg.assetVersion}">
${cfg.googleVerification ? `<meta name="google-site-verification" content="${cfg.googleVerification}">` : ''}
${cfg.adsenseClient ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${cfg.adsenseClient}" crossorigin="anonymous"></script>` : ''}
${jsonLd(page, tools)}
</head>
<body class="${page.type === 'tool' ? 'is-tool' : page.slug ? 'is-page' : 'is-home'}">
${header(tools)}
<main id="main">`;

  let body;
  if (page.type === 'tool') {
    body = `
<section class="tool-hero"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span aria-current="page">${esc(page.short)}</span></nav>
  <h1>${esc(page.h1)}</h1>
  <p class="lead">${page.intro}</p>
</div></section>
<div class="wrap tool-layout">
  <div class="tool-main">
    <section class="card calc" aria-label="Calculator">${page.toolHtml}</section>
    ${ad('afterTool')}
    <article class="prose">${page.content}
    ${page.faq && page.faq.length ? `<h2>Frequently asked questions</h2><div class="faq">${page.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${f.a}</p></details>`).join('')}</div>` : ''}
    <p class="updated">Last reviewed: <time datetime="${cfg.lastUpdated}">${new Date(cfg.lastUpdated).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time></p>
    </article>
  </div>
  <aside class="tool-side">
    ${related.length ? `<div class="card side-card"><h2>Related calculators</h2><ul class="side-list">${related.map((t) => `<li><a href="${href(t.slug)}">${icon(t.icon)}<span>${esc(t.short)}</span></a></li>`).join('')}</ul></div>` : ''}
    ${ad('sidebar')}
  </aside>
</div>`;
  } else {
    body = page.body;
  }

  return `${head}${body}
</main>
${footer(tools)}
<script src="/assets/app.js?v=${cfg.assetVersion}" defer></script>
${page.script ? `<script>document.addEventListener('DOMContentLoaded',function(){${page.script}});</script>` : ''}
</body>
</html>
`;
}

module.exports = { render, icon, esc, href, pageUrl, ad };
