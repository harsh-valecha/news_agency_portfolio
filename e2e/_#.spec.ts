import { test } from '@playwright/test';
import { validatePage } from './helpers';

test('Route: http://127.0.0.1:8000/#', async ({ page }) => {
  await page.goto('http://127.0.0.1:8000/#');
  await validatePage(page);
});