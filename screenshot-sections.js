const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const http = require('http');
const fsp = require('fs').promises;

const MIME = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
};

const server = http.createServer(async (req, res) => {
  let urlPath = req.url.split('?')[0];
  if (urlPath === '/') urlPath = '/index.html';
  const filePath = path.join(__dirname, urlPath);
  try {
    const data = await fsp.readFile(filePath);
    res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(404); res.end(); }
});

const OUT = path.join(__dirname, 'screenshots');

const SECTIONS = [
  { id: 'hero',         label: 'hero'        },
  { id: 'our-gin',      label: 'our-gin'     },
  { id: 'our-story',    label: 'our-story'   },
  { id: 'botanicals',   label: 'botanicals'  },
  { id: 'where-to-buy', label: 'where-to-buy'},
  { id: 'instagram',    label: 'instagram'   },
  { id: 'contact',      label: 'contact'     },
];

const WIDTHS = [375, 768, 1440];

(async () => {
  await new Promise(r => server.listen(3001, r));
  const browser = await chromium.launch();

  for (const w of WIDTHS) {
    const page = await browser.newPage();
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto('http://localhost:3001', { waitUntil: 'networkidle', timeout: 20000 });
    await page.waitForTimeout(1200);
    await page.evaluate(() => {
      document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
      document.querySelectorAll('.hero-badge,.hero-logo,.hero-bottle-wrap,.hero-tagline,.scroll-indicator')
        .forEach(el => { el.style.opacity='1'; el.style.transform='none'; });
    });
    await page.waitForTimeout(300);

    for (const sec of SECTIONS) {
      const el = await page.$(`#${sec.id}`);
      if (!el) continue;
      const file = path.join(OUT, `${w}-${sec.label}.png`);
      await el.screenshot({ path: file });
      console.log(`  ${file}`);
    }
    await page.close();
  }

  await browser.close();
  server.close();
  console.log('Done.');
})();
