const { test, expect } = require('@playwright/test');

test('Search User', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com');

    // Login first

    await page.getByText('Admin').click();

    await page.locator('(//input[contains(@class,"oxd-input")])[2]')
        .fill('testuser01');

    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page.locator('body')).toContainText('testuser01');
});