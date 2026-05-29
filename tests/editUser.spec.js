const { test } = require('@playwright/test');

test('Edit User Details', async ({ page }) => {

    // Login

    await page.getByText('Admin').click();

    await page.locator('.bi-pencil-fill').first().click();

    // Update role/status/username

    await page.getByRole('button', { name: 'Save' }).click();
});