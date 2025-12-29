import { test, expect } from '@playwright/test';

test('Search icon exists', async ({ page }) => {
  await page.goto('https://www.bankfab.com/en-ae/personal');

  await expect(page.locator('.search-icon')).toHaveCount(3);
});
