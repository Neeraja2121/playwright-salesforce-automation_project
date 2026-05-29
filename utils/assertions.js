const { expect } = require('@playwright/test');

class Assertions {

    static async verifyToast(locator, expectedText) {

        await expect(locator).toContainText(expectedText);
    }
}

module.exports = Assertions;