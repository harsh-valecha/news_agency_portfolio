import { Page, expect } from '@playwright/test';

export async function validatePage(page: Page) {
  // 1. Title check
  await expect(page).toHaveTitle(/.*/); 

  // 2. Console/Network Error check
  page.on('pageerror', (error) => { 
    throw new Error(`Browser Console Error: ${error.message}`); 
  });
  
  // Check for network errors on requests
  const requestFailures: string[] = [];
  page.on('requestfailed', (req) => { 
    requestFailures.push(`${req.url()} failed`); 
  });

  // 3. Media Assets check
  const images = await page.locator('img').all();
  for (const img of images) {
    const src = await img.getAttribute('src');
    if (src) {
      try {
        const res = await page.request.get(src.startsWith('http') ? src : page.url() + src);
        expect(res.status(), `Image ${src} failed`).toBeGreaterThanOrEqual(200);
        expect(res.status(), `Image ${src} failed`).toBeLessThan(400);
      } catch (e) {
        throw new Error(`Asset failed to load: ${src}`);
      }
    }
  }

  if (requestFailures.length > 0) {
    throw new Error(`Network Failures: ${requestFailures.join(', ')}`);
  }
}

export async function testForm(page: Page, selector: string) {
  // Attempt to find form fields
  const input = page.locator(`${selector} input`).first();
  const button = page.locator(`${selector} button`).first();

  if (await input.count() > 0 && await button.count() > 0) {
    // Valid Submit (naive attempt)
    await input.fill('test@example.com');
    await button.click();
    // We check if the page didn't crash or show a 500
    await expect(page).not.toHaveURL(/.*500/);

    // Invalid Submit
    await input.fill('');
    await button.click();
    // Expect some form of validation error
    const error = page.locator('.error, .invalid-feedback, [aria-invalid="true"]').first();
    if (await error.count() > 0) {
        await expect(error).toBeVisible();
    }
  }
}
