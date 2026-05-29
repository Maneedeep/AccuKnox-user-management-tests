const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');

test('Add New User', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);

    await login.login('Admin', 'admin123');

    await dashboard.goToAdmin();

    await page.getByRole('button', { name: 'Add' }).click();

    // Fill user details manually based on available employee
});