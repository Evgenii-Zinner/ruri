import { test, expect } from '@playwright/test';

test.describe('Cross-Browser Support Validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('Verify CSS clip-path support', async ({ page }) => {
    const isSupported = await page.evaluate(() => {
      return CSS.supports('clip-path', 'polygon(0 0, 100% 0, 100% 100%, 0 100%)');
    });
    expect(isSupported).toBeTruthy();
  });

  test('Verify OKLCH support', async ({ page }) => {
    const isSupported = await page.evaluate(() => {
      return CSS.supports('background', 'oklch(0% 0 0)');
    });
    expect(isSupported).toBeTruthy();
  });

  test('Verify View Transitions API support', async ({ page, browserName }) => {
    const isSupported = await page.evaluate(() => {
      return 'startViewTransition' in document;
    });

    if (browserName === 'chromium') {
      expect(isSupported).toBeTruthy();
    } else {
      // Allow passing or gracefully warning for non-chromium browsers where it's not fully supported.
      if (!isSupported) {
        console.warn(`View Transitions not supported in ${browserName}`);
      }
    }
  });

  test('Ensure app loads without crashing', async ({ page }) => {
    const title = await page.title();
    expect(title).toBe('Typography - Ruri UI');
    const header = page.locator('.ruri-nav-brand');
    await expect(header).toBeVisible();
  });
});

