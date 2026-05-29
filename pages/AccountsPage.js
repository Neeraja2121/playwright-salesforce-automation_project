class AccountsPage {

    constructor(page) {

        this.page = page;

        // BUTTONS

        this.newBtn = page.getByRole('button', {
            name: 'New'
        });

        this.saveBtn = page.locator(
            '//button[@name="SaveEdit"]'
        );

        // FIELDS

        this.accountName = page.locator(
            'input[name="Name"]'
        );

        this.phoneField = page.locator(
            'input[name="Phone"]'
        );

        this.websiteField = page.locator(
            'input[name="Website"]'
        );

        // TOAST

        this.toast = page.locator(
            '.toastMessage'
        );
    }

    // CREATE ACCOUNT

    async createAccount(name) {

        await this.newBtn.click();

        await this.accountName.fill(name);

        await this.saveBtn.click();
    }

    // EDIT ACCOUNT

    async editAccount(phone, website) {

        await this.page.locator(
            '//button[@name="Edit"]'
        ).first().click();

        await this.phoneField.fill(phone);

        await this.websiteField.fill(website);

        await this.saveBtn.click();
    }

    // DELETE ACCOUNT

    async deleteAccount() {

        // WAIT BEFORE DELETE

        await this.page.waitForTimeout(5000);

        // OPEN ACTION MENU

        await this.page.getByRole('button', {
            name: 'Show more actions'
        }).first().click();

        // CLICK DELETE

        await this.page.getByRole('menuitem', {
            name: 'Delete'
        }).click();

        // CONFIRM DELETE

        await this.page.getByRole('button', {
            name: 'Delete'
        }).click();
    }
}

module.exports = AccountsPage;