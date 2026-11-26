import { test, expect } from '@playwright/test';

test('verify project navigation', async ({ page }) => {
  await page.goto('/');
  // Wait for the app to hydrate
  await page.waitForLoadState('networkidle');

  // Count project rows
  const projectRows = page.locator('div.group');
  const count = await projectRows.count();

  console.log(`Found ${count} projects`);

  for (let i = 0; i < count; i++) {
    const row = projectRows.nth(i);
    // Find the link inside the row
    const link = row.locator('a[href^="/projects/"]');

    // Click the link
    await link.click();

    // Assert navigation
    await expect(page).toHaveURL(/\/projects\/.+/);

    // Return to home
    await page.goBack();
    await page.waitForLoadState('domcontentloaded');
  }
});
