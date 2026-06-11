const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const http = require('http');
const fsp = require('fs').promises;

// ── Static file server ────────────────────────────────────────────
const MIME = {
  '.html': 'text/html',
  '.css':  'text/css',
  '.js':   'application/javascript',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
};

const ROOT = __dirname;

const server = http.createServer(async (req, res) => {
  let urlPath = req.url.split('?')[0];
  if (urlPath === '/') urlPath = '/index.html';
  const filePath = path.join(ROOT, urlPath);
  try {
    const data = await fsp.readFile(filePath);
    const ext  = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
});

// ── Viewport definitions ──────────────────────────────────────────
const VIEWPORTS = [
  { name: '375-iphone',  width: 375,  height: 812 },
  { name: '390-mobile',  width: 390,  height: 844 },
  { name: '768-tablet',  width: 768,  height: 1024 },
  { name: '1024-laptop', width: 1024, height: 768 },
  { name: '1440-desktop',width: 1440, height: 900 },
];

const OUT = path.join(ROOT, 'screenshots');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);

// ── Run ───────────────────────────────────────────────────────────
(async () => {
  await new Promise(r => server.listen(3000, r));
  console.log('Server on http://localhost:3000');

  const browser = await chromium.launch();

  for (const vp of VIEWPORTS) {
    const page = await browser.newPage();
    await page.setViewportSize({ width: vp.width, height: vp.height });

    // Block external network (fonts & Leaflet CDN) so tiles don't time out.
    // Allow local requests only.
    await page.route('**/*', route => {
      const url = route.request().url();
      if (url.startsWith('http://localhost')) return route.continue();
      // Let Google Fonts and Leaflet CDN through so the page looks real:
      return route.continue();
    });

    await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 20000 });
    await page.waitForTimeout(1500);

    // Force all fade-up elements visible (IntersectionObserver never fires in full-page screenshots)
    await page.evaluate(() => {
      document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
      // Collapse hero animations so they don't stay invisible
      document.querySelectorAll('.hero-badge, .hero-logo, .hero-bottle-wrap, .hero-tagline, .scroll-indicator')
        .forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
    });
    await page.waitForTimeout(400);

    // Check for horizontal overflow
    const hasHScroll = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (hasHScroll) console.warn(`  ⚠ Horizontal overflow at ${vp.width}px`);

    const file = path.join(OUT, `${vp.name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(`  Saved ${file}`);

    await page.close();
  }

  await browser.close();
  server.close();
  console.log('Done.');
})();
