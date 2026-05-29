const { test } = require('@playwright/test');

require('dotenv').config();

test.setTimeout(180000);

test('authenticate', async ({ page }) => {

    await page.goto(process.env.BASE_URL);

    await page.locator('#username')
        .fill(process.env.SF_USERNAME);

    await page.locator('#password')
        .fill(process.env.SF_PASSWORD);

    await page.locator('#Login').click();

    console.log('Complete MFA manually');

    // Wait for Salesforce Lightning Home
    await page.waitForURL('**/lightning/**', {
        timeout: 120000
    });

    await page.waitForTimeout(5000);

    // Save authenticated session
    await page.context().storageState({
        path: 'playwright/.auth/user.json'
    });

    console.log('Auth saved successfully');
});

