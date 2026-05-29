const { test, expect } = require('@playwright/test');

require('dotenv').config();

const AppLauncherPage =
    require('../pages/AppLauncherPage');

test('@smoke Contacts Test', async ({ page }) => {

    const app = new AppLauncherPage(page);

    // DIRECTLY OPEN LIGHTNING HOME

    await page.goto('/lightning/page/home');

    // OPEN SALES APP

    await app.openApp('Sales');

    // VALIDATION

    await expect(page).toHaveURL(/lightning/);
});