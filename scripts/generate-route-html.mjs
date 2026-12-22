import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const seoPath = path.join(rootDir, 'src', 'data', 'seo.json');

const BASE_URL = (process.env.VITE_SITE_URL || 'https://sikkimora.com').replace(/\/+$/, '');

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function replaceTag(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

function buildNoscriptBlock(routePath, entry) {
  return `<noscript>
      <main style="max-width:900px;margin:2rem auto;padding:1rem;font-family:sans-serif;line-height:1.6;">
        <h1>${escapeHtml(entry.heading)}</h1>
        <p>${escapeHtml(entry.summary)}</p>
        <nav aria-label="Primary pages">
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/cabs">Our Complete Cab Fleet</a></li>
            <li><a href="/taxi-fares">Taxi Fares &amp; Route Pricing</a></li>
            <li><a href="/packages">Tour &amp; Travel Packages</a></li>
            <li><a href="/our-founder">Meet Our Founder</a></li>
          </ul>
        </nav>
        <p>Current page: ${escapeHtml(routePath)}</p>
      </main>
    </noscript>`;
}

function main() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Expected build output at ${indexHtmlPath}`);
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const seoRoutes = JSON.parse(fs.readFileSync(seoPath, 'utf8'));

  for (const [routePath, entry] of Object.entries(seoRoutes)) {
    const fullUrl = routePath === '/' ? `${BASE_URL}/` : `${BASE_URL}${routePath}`;
    const safeTitle = escapeHtml(entry.title);
    const safeDesc = escapeHtml(entry.description);
    const safeUrl = escapeHtml(fullUrl);

    let html = baseHtml;
    html = replaceTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
    html = replaceTag(
      html,
      /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="title" content="${safeTitle}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    );
    html = replaceTag(
      html,
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${safeUrl}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${safeUrl}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:url" content="${safeUrl}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    ${buildNoscriptBlock(routePath, entry)}`
    );

    if (routePath === '/') {
      fs.writeFileSync(indexHtmlPath, html, 'utf8');
    } else {
      const routeDir = path.join(distDir, routePath.replace(/^\/+/, ''));
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
    }
  }

  console.log(`Generated SEO HTML snapshots for ${Object.keys(seoRoutes).length} routes.`);
}

main();
