class GlobalSearch {

    constructor(page) {

        this.page = page;

        // global search box

        this.searchBox = page.locator(
            'input[placeholder="Search Salesforce"]'
        );
    }

    async searchRecord(recordName) {

        // wait for search box

        await this.searchBox.waitFor({
            timeout: 60000
        });

        // search record

        await this.searchBox.fill(recordName);

        await this.page.keyboard.press('Enter');

        await this.page.waitForTimeout(5000);

        // open searched record

        await this.page.locator(
            `//a[contains(@title,"${recordName}")]`
        ).first().click();
    }
}

module.exports = GlobalSearch;