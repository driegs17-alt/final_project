// Renders the six 300 dpi print files straight from sketch/sketch.js.
//   node tools/render-prints.js            → argd4190/poster/print-files/*.png (3300 × 5100 px)
// Needs Node and Playwright (npm i -D playwright). Then run tools/make-pdfs.py.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'argd4190', 'poster', 'print-files');
const CITIES = ['charleston', 'amsterdam', 'lisbon', 'paris', 'havana', 'jaipur'];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  for (const city of CITIES) {
    await page.goto('file://' + path.join(root, 'tools', 'print.html') + '?city=' + city);
    await page.waitForFunction(() => window.Facades && document.querySelector('#facades canvas'));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(800);
    const { url, name } = await page.evaluate(() => {
      const s = Facades.state();
      const g = Facades.renderPoster(3, 1);
      return { url: g.elt.toDataURL('image/png'), name: 'FACADES_' + s.no + '_' + s.name + '_11x17_300dpi' };
    });
    fs.writeFileSync(path.join(out, name + '.png'), Buffer.from(url.split(',')[1], 'base64'));
    console.log('✓', name);
  }
  await browser.close();
})();
