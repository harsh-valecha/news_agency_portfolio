
import { test } from '@playwright/test';
import { validatePage, testForm } from './helpers';

test('Route: http://127.0.0.1:8000/portfolio/silent-shift-urban-architecture/', async ({ page }) => {
  await page.goto('http://127.0.0.1:8000/portfolio/silent-shift-urban-architecture/');
  await validatePage(page);
  
  // Try to find any forms on the page to test
  const forms = await page.locator('form').all();
  for (const form of forms) {
    const id = await form.getAttribute('id');
    const selector = id ? '#' + id : 'form';
    await testForm(page, selector);
  }
});