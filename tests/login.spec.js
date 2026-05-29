const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

require('dotenv').config();

test('@smoke Login Test', async ({ page }) => {

    const login = new LoginPage(page);

    await login.navigate();

    await login.login(
        process.env.SF_USERNAME,
        process.env.SF_PASSWORD
    );

    await expect(page).toHaveURL(/lightning/);
});