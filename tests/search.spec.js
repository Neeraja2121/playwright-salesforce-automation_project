const { test, expect } = require('@playwright/test');

test('@smoke Global Search', async ({ page }) => {

    await page.goto(
'https://orgfarm-7622bf90dd-dev-ed.develop.lightning.force.com/lightning/page/home'
    );

    await page.waitForTimeout(20000);

    // SEARCH ICON

    const searchIcon = page.locator(
        'button[aria-label="Search"]'
    ).first();

    await searchIcon.click();

    await page.waitForTimeout(3000);

    // SEARCH INPUT

    const searchInput = page.locator(
        'input[type="search"]'
    ).last();

    await searchInput.fill('AutoAccount');

    await page.keyboard.press('Enter');

    await page.waitForTimeout(5000);

    // VALIDATION

    await expect(page).toHaveURL(/one.app/);
});