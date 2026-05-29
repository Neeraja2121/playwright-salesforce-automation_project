class GlobalSearch {

    constructor(page) {

        this.page = page;

        // GLOBAL SEARCH BOX

        this.searchBox = page.locator(
            'input[placeholder="Search Salesforce"]'
        );
    }

    async searchRecord(recordName) {

        // WAIT FOR SEARCH BOX

        await this.searchBox.waitFor({
            timeout: 60000
        });

        // SEARCH RECORD

        await this.searchBox.fill(recordName);

        await this.page.keyboard.press('Enter');

        await this.page.waitForTimeout(5000);

        // OPEN SEARCH RESULT

        await this.page.locator(
            `//a[contains(@title,"${recordName}")]`
        ).first().click();
    }
}

module.exports = GlobalSearch;