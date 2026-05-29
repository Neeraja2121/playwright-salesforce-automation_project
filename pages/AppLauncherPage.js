class AppLauncherPage {

    constructor(page) {

        this.page = page;

        // FIXED LOCATOR
        this.waffle = page.locator(
            '//button[contains(@class,"slds-icon-waffle")]'
        );

        this.search = page.locator(
            '//input[@placeholder="Search apps and items..."]'
        );
    }

    async openApp(appName) {

        // WAIT FOR PAGE FULLY LOAD
        await this.page.waitForLoadState('domcontentloaded');

        await this.page.waitForTimeout(10000);

        // WAIT FOR WAFFLE
        await this.waffle.waitFor({
            state: 'visible',
            timeout: 120000
        });

        // CLICK WAFFLE
        await this.waffle.click();

        await this.page.waitForTimeout(3000);

        // SEARCH APP
        await this.search.fill(appName);

        await this.page.waitForTimeout(3000);

        // CLICK SALES APP
   
    await this.page.locator(
   `//one-app-launcher-app-tile//*[text()='${appName}']`
    ).first().click();


        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = AppLauncherPage;
