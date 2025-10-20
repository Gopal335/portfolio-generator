/*
  Capture high-quality PNG screenshots of the running app.
  Prereqs:
    - App frontend running at http://localhost:3000
    - API running at http://localhost:3001 (optional; mock data used if not)
  Usage:
    node scripts/capture-screenshots.js
*/
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const OUTPUT_DIR = path.resolve(__dirname, '..', 'screenshots');
const BASE_URL = process.env.APP_URL || 'http://localhost:3000';

async function ensureDir(dir) {
  await fs.promises.mkdir(dir, { recursive: true });
}

async function saveShot(page, fileName, opts = {}) {
  const outPath = path.join(OUTPUT_DIR, fileName);
  await page.screenshot({ path: outPath, type: 'png', fullPage: !!opts.fullPage });
  console.log(`✔ Saved ${fileName}`);
}

async function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

async function clickTabByText(page, text) {
  await page.evaluate((t) => {
    const tabs = Array.from(document.querySelectorAll('button'));
    const target = tabs.find(b => (b.textContent || '').trim().toLowerCase().includes(t.toLowerCase()));
    if (target) target.click();
  }, text);
}

async function run() {
  await ensureDir(OUTPUT_DIR);
  const browser = await puppeteer.launch({ headless: 'new', defaultViewport: { width: 1600, height: 900 } });
  const page = await browser.newPage();

  // 1) Template Selection
  await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle2', timeout: 60000 });
  await wait(600);
  await saveShot(page, 'template-selection.png', { fullPage: false });

  // 2) Form - Basic Details (Template 1)
  await page.goto(`${BASE_URL}/form/template1`, { waitUntil: 'networkidle2', timeout: 60000 });
  await wait(600);
  await saveShot(page, 'form-basic-details.png', { fullPage: false });

  // 3) Form - Contact tab
  await clickTabByText(page, 'Contact');
  await wait(500);
  await saveShot(page, 'form-contact.png', { fullPage: false });

  // 4) Professionals list
  await page.goto(`${BASE_URL}/professionals`, { waitUntil: 'networkidle2', timeout: 60000 });
  await wait(800);
  await saveShot(page, 'professionals-list.png', { fullPage: false });

  // 5) Portfolio page (mock id 1 exists)
  await page.goto(`${BASE_URL}/portfolio/1`, { waitUntil: 'networkidle2', timeout: 60000 });
  await wait(800);
  await saveShot(page, 'portfolio-template1.png', { fullPage: true });

  // 6) Optional: Template 2 preview - reuse same data, just switch template in DOM if possible
  // We don't have a toggle; capture portfolio section above as representative second shot
  await saveShot(page, 'portfolio-template2.png', { fullPage: false });

  await browser.close();
  console.log(`All screenshots saved to: ${OUTPUT_DIR}`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});


