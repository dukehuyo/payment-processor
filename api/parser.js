/**
 * payment-processor/parser.js
 *
 * A parser for payment processor data
 */

const fs = require('fs');
const xml2js = require('xml2js');

class PaymentParser {
  constructor(filename) {
    this.filename = filename;
  }

  async parse() {
    try {
      const data = await fs.promises.readFile(this.filename, 'utf8');
      const parser = new xml2js.Parser({ explicitArray: false });
      const result = await parser.parseStringPromise(data);
      return result;
    } catch (err) {
      console.error(`Error parsing payment data: ${err}`);
      return null;
    }
  }
}

module.exports = PaymentParser;