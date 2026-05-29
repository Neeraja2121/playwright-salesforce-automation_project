class RecordViewPage {

    constructor(page) {

        this.page = page;

        // ACCOUNT HEADER NAME

        this.header = page.locator(
            '//slot[@name="primaryField"]/lightning-formatted-text'
        );
    }

    async validateRecord(name) {

        await this.header.waitFor({
            timeout: 30000
        });

        return await this.header.textContent();
    }
}

module.exports = RecordViewPage;

