import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { preview } from 'vite';

const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
const base = `http://127.0.0.1:${server.httpServer.address().port}`;
let browser;
try {
  browser = await chromium.launch();
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, locale: 'nl-BE' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.url().startsWith(base) && response.status() >= 400) {
        errors.push(`${response.status()} ${response.url()}`);
      }
    });
    await page.goto(base);
    await page.getByRole('heading', { name: 'Selected work.' }).waitFor();
    const cards = page.locator('#projects button').filter({ has: page.locator('h3') });
    assert.equal(await cards.count(), 14);
    const cvLinks = page.locator('a[href*="canva.link"]');
    assert.ok(await cvLinks.count() > 0);
    for (const href of await cvLinks.evaluateAll(links => links.map(link => link.href))) {
      assert.equal(href, 'https://canva.link/vxnu27dtrlh5cq0');
    }
    assert.equal(await page.locator('ol[aria-label="Timeline"] li').count(), 5);
    await page.getByRole('button', { name: 'Older', exact: true }).click();
    await page.waitForFunction(() => document.querySelector('ol[aria-label="Timeline"]').scrollLeft > 0);
    assert.equal(await page.locator('#skills li').count(), 40);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Skills' }).click();
    await page.waitForFunction(() => document.querySelector('a[href="#skills"][aria-current="location"]'));
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects' }).click();
    await page.waitForFunction(() => document.querySelector('a[href="#projects"][aria-current="location"]'));
    const titles = await cards.locator('h3').allTextContents();
    await cards.first().click();
    await page.getByRole('dialog').getByRole('heading', { level: 1, name: titles[0].trim() }).waitFor();
    await page.getByRole('button', { name: 'Close' }).click();
    const slugs = [...(await readFile('public/sitemap.xml', 'utf8')).matchAll(/\/project\/([^<]+)</g)].map(m => m[1]);
    assert.equal(slugs.length, 14);
    for (const slug of slugs) {
      await page.goto(`${base}/project/${slug}`);
      await page.getByRole('heading', { level: 1 }).waitFor();
      assert.notEqual(await page.getByRole('heading', { level: 1 }).textContent(), '404');
    }
    for (const route of ['/missing', '/project/missing']) {
      await page.goto(`${base}${route}`);
      await page.getByRole('heading', { name: '404' }).waitFor();
      await page.getByRole('link', { name: 'Back to Home' }).click();
      await page.waitForURL(`${base}/`);
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log(`PASS ${width}px: 14 projects, navigation, timeline, popup, CV links, 404, no browser/asset errors`);
  }
  const english = await browser.newPage({ locale: 'en-GB' });
  await english.goto(base);
  await english.locator('a[href*="canva.link"]').first().waitFor();
  for (const href of await english.locator('a[href*="canva.link"]').evaluateAll(links => links.map(link => link.href))) {
    assert.equal(href, 'https://canva.link/k8tnkckzwzj2ab1');
  }
  console.log('PASS English CV links');
} finally {
  await browser?.close();
  await new Promise((resolve, reject) => server.httpServer.close(error => error ? reject(error) : resolve()));
}
