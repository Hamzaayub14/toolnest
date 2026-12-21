// Static site generator for ToolNest. No dependencies: `node build.mjs` → dist/
import { mkdirSync, writeFileSync, readFileSync, cpSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import site from './site.config.mjs';
import { tools, categories } from './src/tools.mjs';
import { pages } from './src/pages.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');
const SITE = site.url.replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);
const year = new Date().getFullYear();
const css = readFileSync(join(root, 'src/site.css'), 'utf8').replace(/\s*\n\s*/g, '').replace(/\/\*.*?\*\//g, '');
const bySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

function write(path, content) {
  const file = join(out, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

// ── Ads ──────────────────────────────────────────────────────
const client = site.adsenseClient.trim();
function ad(position) {
  if (!client) return '';
  const slot = site.adSlots[position];
  if (!slot) return ''; // Auto ads place ads themselves
  return `<div class="ad" data-ad="${position}"><span class="ad-label">Advertisement</span><ins class="adsbygoogle" style="display:block" data-ad-client="${esc(client)}" data-ad-slot="${esc(slot)}" data-ad-format="auto" data-full-width-responsive="true"></ins></div>`;
}

// ── Layout ───────────────────────────────────────────────────
function layout({ path, title, description, body, jsonld = [], scripts = [], ogType = 'website', noindex = false }) {
  const url = SITE + path;
  const fullTitle = path === '/' ? title : `${title} | ${site.name}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}/og-image.jpg">
<meta name="theme-color" content="#2563eb">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
${site.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(site.googleSiteVerification)}">` : ''}
<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{if(localStorage.getItem('tn-consent')==='granted')gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});else(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=1}catch(e){}
</script>
${client ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(client)}" crossorigin="anonymous"></script>` : ''}
<style>${css}</style>
${jsonld.map(ld).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap">
    <a class="logo" href="/" aria-label="${esc(site.name)} home"><img src="/favicon.svg" width="28" height="28" alt=""> ${esc(site.name)}</a>
    <nav aria-label="Main">
      <a href="/#image">Image</a><a href="/#text">Text</a><a href="/#dev">Developer</a><a href="/#utility">Utilities</a>
    </nav>
  </div>
</header>
<main id="main" class="wrap">
${body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-grid">
      ${Object.entries(categories).map(([key, label]) => `<div><h2 class="foot-h">${label}</h2><ul>${tools.filter((t) => t.category === key).map((t) => `<li><a href="/${t.slug}/">${esc(t.name)}</a></li>`).join('')}</ul></div>`).join('')}
      <div><h2 class="foot-h">${esc(site.name)}</h2><ul><li><a href="/about/">About</a></li><li><a href="/contact/">Contact</a></li><li><a href="/privacy-policy/">Privacy Policy</a></li><li><a href="/terms/">Terms of Use</a></li><li><button type="button" class="linkish" data-consent-open>Cookie settings</button></li></ul></div>
    </div>
    <p class="muted small">© ${year} ${esc(site.name)}. All tools run in your browser — your files never leave your device.</p>
  </div>
</footer>
<div class="consent" role="dialog" aria-live="polite" aria-label="Cookie consent" data-consent hidden>
  <p>We use cookies to show ads and understand how the site is used. Choose “Accept” to allow personalised ads, or “Reject” for non-personalised ads only. <a href="/privacy-policy/#cookies">Learn more</a>.</p>
  <div class="row"><button type="button" class="btn" data-consent-choice="denied">Reject</button><button type="button" class="btn primary" data-consent-choice="granted">Accept</button></div>
</div>
<script src="/assets/app.js" defer></script>
${scripts.map((s) => `<script src="${s}" defer></script>`).join('\n')}
</body>
</html>
`;
}

const card = (t) => `<li><a class="card" href="/${t.slug}/"><span class="card-icon" aria-hidden="true">${t.icon}</span><span><strong>${esc(t.name)}</strong><span class="muted small">${esc(t.lead.split(/(?<=\.) /)[0])}</span></span></a></li>`;

const organization = { '@type': 'Organization', name: site.name, url: SITE + '/', logo: SITE + '/icon-512.png' };

// ── Build ────────────────────────────────────────────────────
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'public'), out, { recursive: true });
cpSync(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });

const sitemap = [];

// Home
{
  const body = `
<section class="hero">
  <h1>Free online tools that run in your browser</h1>
  <p class="lead">${esc(site.name)} has fast, simple tools to convert and compress images, make QR codes, count words, format JSON, generate passwords and more. No sign-up, no watermarks — and your files never leave your device.</p>
</section>
${ad('top')}
${Object.entries(categories).map(([key, label]) => `
<section id="${key}" class="cat">
  <h2>${label}</h2>
  <ul class="cards">${tools.filter((t) => t.category === key).map(card).join('')}</ul>
</section>`).join('')}
<section class="prose">
  <h2>Why use ${esc(site.name)}?</h2>
  <ul>
    <li><strong>Private by design.</strong> Every tool works locally in your browser. Images, text and files are never uploaded to a server.</li>
    <li><strong>Fast.</strong> Pages are tiny and load instantly, even on slow mobile connections.</li>
    <li><strong>Free and unlimited.</strong> No accounts, no daily limits and no watermarks.</li>
    <li><strong>Works everywhere.</strong> Use the tools on your phone, tablet or computer, in any modern browser.</li>
  </ul>
</section>`;
  write('index.html', layout({
    path: '/',
    title: `${site.name} — ${site.tagline}`,
    description: `Free online tools: PNG to JPG, image compressor & resizer, QR code generator, word counter, JSON formatter, password generator and more. Private, no sign-up.`,
    body,
    jsonld: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: SITE + '/', description: site.tagline, publisher: organization },
      { '@context': 'https://schema.org', ...organization },
      { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/${t.slug}/`, name: t.name })) },
    ],
  }));
  sitemap.push({ loc: '/', priority: '1.0' });
}

// Tool pages
for (const t of tools) {
  const path = `/${t.slug}/`;
  const related = t.related.map((s) => bySlug[s]).filter(Boolean);
  const more = tools.filter((x) => x.slug !== t.slug && !t.related.includes(x.slug));
  const body = `
<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/#${t.category}">${categories[t.category]}</a></li><li aria-current="page">${esc(t.name)}</li></ol></nav>
<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.lead)}</p>
${ad('top')}
${t.ui}
<noscript><p class="error">This tool needs JavaScript enabled in your browser.</p></noscript>
${ad('inContent')}
<div class="content">
  <article class="prose">
    <h2>How to use the ${esc(t.name)}</h2>
    <ol class="steps">${t.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
    <h2>About this tool</h2>
    ${t.about}
    <h2>Frequently asked questions</h2>
    <div class="faq">${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </article>
  <aside class="side" aria-label="Related tools">
    ${ad('sidebar')}
    <h2 class="h3">Related tools</h2>
    <ul class="cards compact">${related.map(card).join('')}</ul>
    <h2 class="h3">More free tools</h2>
    <ul class="links">${more.map((x) => `<li><a href="/${x.slug}/">${esc(x.name)}</a></li>`).join('')}</ul>
  </aside>
</div>`;
  const scripts = [...(t.vendor || []).map((v) => `/assets/vendor/${v}`), `/assets/tools/${t.script}`];
  write(`${t.slug}/index.html`, layout({
    path,
    title: t.title,
    description: t.description,
    body,
    scripts,
    jsonld: [
      {
        '@context': 'https://schema.org', '@type': 'WebApplication', name: t.h1, url: SITE + path,
        description: t.description, applicationCategory: t.category === 'dev' ? 'DeveloperApplication' : t.category === 'image' ? 'MultimediaApplication' : 'UtilitiesApplication',
        operatingSystem: 'Any', browserRequirements: 'Requires JavaScript and a modern web browser',
        isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: organization,
      },
      {
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: categories[t.category], item: `${SITE}/#${t.category}` },
          { '@type': 'ListItem', position: 3, name: t.name, item: SITE + path },
        ],
      },
    ],
  }));
  sitemap.push({ loc: path, priority: '0.9' });
}

// Static pages (about, contact, privacy, terms)
for (const p of pages(site, SITE, today)) {
  write(`${p.slug}/index.html`, layout({
    path: `/${p.slug}/`, title: p.title, description: p.description,
    body: `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">${esc(p.title)}</li></ol></nav><article class="prose page"><h1>${esc(p.title)}</h1>${p.body}</article>`,
  }));
  sitemap.push({ loc: `/${p.slug}/`, priority: '0.3' });
}

// 404
write('404.html', layout({
  path: '/404.html', title: 'Page not found', description: 'The page you were looking for does not exist.', noindex: true,
  body: `<section class="hero"><h1>Page not found</h1><p class="lead">Sorry, that page does not exist. Try one of our free tools:</p></section><ul class="cards">${tools.map(card).join('')}</ul>`,
}));

// sitemap.xml, robots.txt, ads.txt, manifest
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((u) => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
write('ads.txt', client
  ? `google.com, ${client.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`
  : `# Google AdSense ads.txt\n# Set adsenseClient in site.config.mjs (or the ADSENSE_CLIENT env var) and redeploy;\n# this file will then contain: google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0\n`);
write('site.webmanifest', JSON.stringify({
  name: site.name, short_name: site.name, description: site.tagline, start_url: '/', scope: '/', display: 'standalone',
  background_color: '#ffffff', theme_color: '#2563eb',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 2));

console.log(`Built ${readdirSync(out).length} entries, ${sitemap.length} sitemap URLs → dist/ (site: ${SITE}, ads: ${client || 'off'})`);
