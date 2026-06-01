import { test, expect } from '@playwright/test';

test.describe('your supporter app visual e2e', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the local dev server
    await page.goto('http://localhost:5173/');
  });

  test('should show title and buttons', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Your Supporter');
    await expect(page.getByRole('button', { name: 'i am tired 🔋' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'idk where to start 🧭' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'i am sinking in tasks 🌊' })).toBeVisible();
  });

  test('clicking "i am tired" shows a message', async ({ page }) => {
    await page.getByRole('button', { name: 'i am tired 🔋' }).click();
    await expect(page.locator('.support-message')).toBeVisible();
    
    // Slow down for visual effect if running in headed mode
    await page.waitForTimeout(1000);
  });

  test('clicking "idk where to start" shows a message', async ({ page }) => {
    await page.getByRole('button', { name: 'idk where to start 🧭' }).click();
    await expect(page.locator('.support-message')).toBeVisible();
    await page.waitForTimeout(1000);
  });

  test('clicking "i am sinking in tasks" shows a message', async ({ page }) => {
    await page.getByRole('button', { name: 'i am sinking in tasks 🌊' }).click();
    await expect(page.locator('.support-message')).toBeVisible();
    await page.waitForTimeout(1000);
  });
});
