const { test, expect } = require('@playwright/test');

test('Validate Updated User', async ({ page }) => {

    // Login

    await page.getByText('Admin').click();

    await page.locator('(//input[contains(@class,"oxd-input")])[2]')
        .fill('testuser02');

    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page.locator('body')).toContainText('testuser02');
});