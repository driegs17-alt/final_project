// Prints argd4190/presentation/deck.html to FACADES_presentation.pdf and saves a JPG of
// every slide in argd4190/presentation/slides/.  Serve the repo first, then:
//   python3 -m http.server 8811      (from the folder that holds final_project/)
//   node final_project/tools/make-deck.js
// Needs Node and Playwright.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const URL = process.env.DECK_URL || 'http://127.0.0.1:8811/final_project/argd4190/presentation/deck.html';
(async () => {
  const outDir = path.join(root, 'argd4190', 'presentation', 'slides');
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: '.nav { display: none !important; }' });
  const n = await page.evaluate(() => document.querySelectorAll('.slide').length);
  for (let i = 0; i < n; i++) {
    await page.evaluate((k) => window.showSlide(k), i);
    await page.waitForTimeout(150);
    const file = path.join(outDir, 'slide-' + String(i + 1).padStart(2, '0') + '.jpg');
    await page.screenshot({ path: file, type: 'jpeg', quality: 82 });
    console.log('✓ slide', i + 1);
  }
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: path.join(root, 'argd4190', 'presentation', 'FACADES_presentation.pdf'), width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true });
  console.log('✓ argd4190/presentation/FACADES_presentation.pdf');
  await browser.close();
})();
