const { test } = require('@playwright/test');

test('Delete User', async ({ page }) => {

    // Login

    await page.getByText('Admin').click();

    await page.locator('input[type="checkbox"]').nth(1).check();

    await page.locator('.bi-trash').first().click();

    await page.getByRole('button', { name: /Yes, Delete/i }).click();
});