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

    // directly navigate to accounts page

    await page.goto(
'https://orgfarm-7622bf90dd-dev-ed.develop.lightning.force.com/lightning/o/Account/list'
);

    //wait for page to load

    await page.waitForTimeout(5000);

    //create account

    await accounts.createAccount(accName);

    //verify create toast

    await Assertions.verifyToast(
        accounts.toast,
        'Account'
    );

    //validate account creation

    const text = await record.validateRecord(accName);

    expect(text).toContain(accName);

   

    //delete account

    await accounts.deleteAccount();

    //verify delete toast

    await Assertions.verifyToast(
        accounts.toast,
        'deleted'
    );

});

