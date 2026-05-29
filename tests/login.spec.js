const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Login to OrangeHRM', async ({ page }) => {

    const login = new LoginPage(page);

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await login.login('Admin', 'admin123');

    await expect(page).toHaveURL(/dashboard/);
});