const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 }
  });
  const page = await context.newPage();
  const pages = [
    { name: 'rooms', url: 'http://localhost:3000/rooms' },
    { name: 'about', url: 'http://localhost:3000/about' },
    { name: 'amenities', url: 'http://localhost:3000/amenities' },
    { name: 'gallery', url: 'http://localhost:3000/gallery' },
    { name: 'contact', url: 'http://localhost:3000/contact' }
  ];
  for (const p of pages) {
    await page.goto(p.url, { waitUntil: 'networkidle' });
    await page.screenshot({ path: `verification/final_${p.name}.png`, fullPage: true });
  }
  await browser.close();
})();
