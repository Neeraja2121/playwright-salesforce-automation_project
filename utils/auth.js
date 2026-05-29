require('dotenv').config();

console.log(process.env.SF_USERNAME);

const { chromium } = require('@playwright/test');

async function globalLogin() {

    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();

    await page.goto(process.env.BASE_URL);

    await page.locator('#username')
        .fill(process.env.SF_USERNAME);

    await page.locator('#password')
        .fill(process.env.SF_PASSWORD);

    await page.locator('#Login').click();

    await page.context().storageState({
        path: 'playwright/.auth/user.json'
    });

    await browser.close();
}

globalLogin();