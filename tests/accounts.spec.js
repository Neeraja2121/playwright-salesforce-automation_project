const { test, expect } = require('@playwright/test');

const AccountsPage = require('../pages/AccountsPage');
const RecordViewPage = require('../pages/RecordViewPage');

const DataFactory = require('../utils/dataFactory');
const Assertions = require('../utils/assertions');

test('@regression Accounts CRUD', async ({ page }) => {

    const accounts = new AccountsPage(page);

    const record = new RecordViewPage(page);

    // Generate Dynamic Account Name

    const accName = DataFactory.generateAccountName();

    // DIRECTLY OPEN ACCOUNTS PAGE

    await page.goto(
'https://orgfarm-7622bf90dd-dev-ed.develop.lightning.force.com/lightning/o/Account/list'
);

    // WAIT FOR SALESFORCE TO LOAD

    await page.waitForTimeout(5000);

    // CREATE ACCOUNT

    await accounts.createAccount(accName);

    // VERIFY SUCCESS TOAST

    await Assertions.verifyToast(
        accounts.toast,
        'Account'
    );

    // VALIDATE ACCOUNT HEADER

    const text = await record.validateRecord(accName);

    expect(text).toContain(accName);

   

    // DELETE ACCOUNT

    await accounts.deleteAccount();

    // VERIFY DELETE TOAST

    await Assertions.verifyToast(
        accounts.toast,
        'deleted'
    );

});

