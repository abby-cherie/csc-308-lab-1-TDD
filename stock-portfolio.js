class StockPortfolio {
  constructor() {

  // 2.1... starts empty...

    this.stocks = {};
  }

  // 2.2 ...

  isEmpty() {
    return Object.keys(this.stocks).length === 0;
  }

  // 2.3 ...

  buy(symbol, shares) {
    if (!this.stocks[symbol]) {
      this.stocks[symbol] = 0;
    }
    this.stocks[symbol] += shares;
  }

  // 2.4 + 2.8 ...

  sell(symbol, shares) {
    if (!this.stocks[symbol] || this.stocks[symbol] < shares) {
      throw new Error('Not possible to sell this number of shares.');
    }

    this.stocks[symbol] -= shares;

  // 2.6 ...

    if (this.stocks[symbol] === 0) {
      delete this.stocks[symbol];
    }
  }

  // 2.5 ...

  count() {
    return Object.keys(this.stocks).length;
  }

  // 2.7 ...
  
  shares(symbol) {
    return this.stocks[symbol] || 0;
  }
}

module.exports = StockPortfolio;