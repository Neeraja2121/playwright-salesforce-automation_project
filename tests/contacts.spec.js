const { test, expect } = require('@playwright/test');

require('dotenv').config();

const AppLauncherPage =
    require('../pages/AppLauncherPage');

test('@smoke Contacts Test', async ({ page }) => {

    const app = new AppLauncherPage(page);

    // directly navigate to home page

    await page.goto('/lightning/page/home');

    //open sales app

    await app.openApp('Sales');

    //validation

    await expect(page).toHaveURL(/lightning/);
});