import { test } from '@playwright/test';
import { validatePage } from './helpers';

test('Route: http://127.0.0.1:8000/portfolio/silent-shift-urban-architecture/', async ({ page }) => {
  await page.goto('http://127.0.0.1:8000/portfolio/silent-shift-urban-architecture/');
  await validatePage(page);
});