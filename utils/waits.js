class Waits {

    static async waitForLightning(page) {

        await page.waitForLoadState('domcontentloaded');

        await page.waitForTimeout(5000);
    }

    static async waitForToast(page) {

        await page.locator('.toastMessage')
            .waitFor({
                timeout: 30000
            });
    }

    static async shortWait(page) {

        await page.waitForTimeout(3000);
    }
}

module.exports = Waits;

