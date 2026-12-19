import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const source = pathToFileURL(resolve(root, 'brochure.html')).href;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });

await page.goto(source, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: 'print' });

await page.pdf({
  path: resolve(root, 'brochure.pdf'),
  printBackground: true,
  preferCSSPageSize: true,
});

await page.emulateMedia({ media: 'screen' });
const pages = page.locator('.page');
for (let i = 0; i < await pages.count(); i += 1) {
  await pages.nth(i).screenshot({ path: resolve(root, `preview-${i + 1}.png`) });
}

await browser.close();
console.log('Built brochure.pdf and preview images.');
