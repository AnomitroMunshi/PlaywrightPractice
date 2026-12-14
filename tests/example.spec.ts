import { test, expect } from '@playwright/test';

test('loads a page and verifies its title', async ({ page }) => {
  await page.setContent('<title>Playwright Smoke Test</title><h1>It works!</h1>');

  await expect(page).toHaveTitle('Playwright Smoke Test');
  await expect(page.getByRole('heading', { name: 'It works!' })).toBeVisible();
});
