class DashboardPage {
    constructor(page) {
        this.page = page;
        this.adminMenu = page.getByText('Admin');
    }

    async goToAdmin() {
        await this.adminMenu.click();
    }
}

module.exports = DashboardPage;