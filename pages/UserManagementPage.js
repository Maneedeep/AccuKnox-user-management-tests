class UserManagementPage {
    constructor(page) {
        this.page = page;
    }

    async clickAddUser() {
        await this.page.getByRole('button', { name: 'Add' }).click();
    }

    async searchUser(username) {
        await this.page.locator('(//input[contains(@class,"oxd-input")])[2]').fill(username);
        await this.page.getByRole('button', { name: 'Search' }).click();
    }

    async deleteUser() {
        await this.page.locator('.bi-trash').first().click();
        await this.page.getByRole('button', { name: /Yes, Delete/i }).click();
    }
}

module.exports = UserManagementPage;