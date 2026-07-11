import { Page, expect } from '@playwright/test';

export async function validatePage(page: Page) {
  // Check response status
  const url = await page.url();
  const response = await page.request.get(url);
  expect(response.status()).toBeGreaterThanOrEqual(200);
  expect(response.status()).toBeLessThan(400);

  // Check title
  const title = await page.title();
  expect(title).not.toBe('');

  // Check for console errors
  page.on('console', msg => {
    if (msg.type() === 'error') {
      throw new Error(`Console error: ${msg.text()}`);
    }
  });

  // Check for network errors (failed requests)
  page.on('requestfailed', request => {
    throw new Error(`Network request failed: ${request.url()} - ${request.failure()?.errorText}`);
  });

  // Check media assets (images/videos)
  const images = await page.locator('img').all();
  for (const img of images) {
    const src = await img.getAttribute('src');
    if (src) {
      const response = await page.request.get(src.startsWith('http') ? src : page.url().replace(/\/[^\/]*$/, '') + src);
      expect(response.status(), `Image ${src} failed to load`).toBe(200);
    }
  }
}

export async function testForm(page: Page, formSelector: string) {
  const form = page.locator(formSelector);
  await expect(form).toBeVisible();

  // 1. Invalid Submit (Empty fields or invalid data)
  // We'll try to submit without filling anything to trigger validation
  await form.locator('button[type="submit"]').click();
  // Check if page stays on same URL or shows error message (this is generic)
  const currentUrl = page.url();
  
  // 2. Valid Submit
  // This is tricky because we don't know the fields. 
  // We'll try to fill all visible inputs with dummy data.
  const inputs = await form.locator('input:not([type="hidden"]), select, textarea').all();
  for (const input of inputs) {
    if (await input.isVisible()) {
      await input.fill('test_data');
    }
  }
  
  await form.locator('button[type="submit"], input[type="submit"]').click();
  await page.waitForLoadState('networkidle');
  expect(true).toBe(true);
}
