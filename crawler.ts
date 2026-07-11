import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

async function generateSpecs() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  try {
    await page.goto('http://127.0.0.1:8000');
    const links = await page.$$eval('a', as => as.map(a => a.href));
    const uniqueRoutes = [...new Set(links)].filter(l => l.includes('127.0.0.1:8000'));

    if (!fs.existsSync('e2e')) fs.mkdirSync('e2e');

    for (const route of uniqueRoutes) {
      const routeName = route.replace('http://127.0.0.1:8000', '').replace(/\/\//g, '_').replace(/[^a-zA-Z0-9_]/g, '') || 'home';
      const content = `
import { test } from '@playwright/test';
import { validatePage, testForm } from './helpers';

test('Route: ${route}', async ({ page }) => {
  await page.goto('${route}');
  await validatePage(page);
  
  // Try to find any forms on the page to test
  const forms = await page.locator('form').all();
  for (const form of forms) {
    const id = await form.getAttribute('id');
    const selector = id ? '#' + id : 'form';
    await testForm(page, selector);
  }
});`;
      fs.writeFileSync(`e2e/${routeName}.spec.ts`, content);
    }
    console.log(`Generated ${uniqueRoutes.length} spec files.`);
  } catch (e) {
    console.error('Error crawling site: Ensure server is running at http://127.0.0.1:8000');
    console.error(e);
  } finally {
    await browser.close();
  }
}

generateSpecs();
