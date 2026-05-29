class DataFactory {

    static generateAccountName() {

        return `AutoAccount_${Date.now()}`;
    }
}

module.exports = DataFactory;