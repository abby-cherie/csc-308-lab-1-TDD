const StockPortfolio = require('./stock-portfolio');

// 2.1 ... the portfolio is initialized as empty using an object to store stock symbols and 
// their shares.

test('portfolio starts empty', () => {
  const p = new StockPortfolio();
  expect(p.isEmpty()).toBe(true);
  expect(p.count()).toBe(0);
});


// 2.2 ... the isEmpty() method checks whether the portfolio contains any stocks.

test('portfolio is not empty after buying shares', () => {
  const p = new StockPortfolio();
  p.buy('AAPL', 5);
  expect(p.isEmpty()).toBe(false);
});

// 2.3 ... the buy() method allows adding shares for a given stock symbol, while updating 
// existing entries when necessary. 

test('buy adds shares for new stock', () => {
  const p = new StockPortfolio();
  p.buy('AAPL', 5);
  expect(p.shares('AAPL')).toBe(5);
});

test('buy accumulates shares for same stock', () => {
  const p = new StockPortfolio();
  p.buy('AAPL', 5);
  p.buy('AAPL', 3);
  expect(p.shares('AAPL')).toBe(8);
});

// 2.4 ... the sell() method subtracts shares from a stock symbol.

test('sell reduces shares correctly', () => {
  const p = new StockPortfolio();
  p.buy('AAPL', 10);
  p.sell('AAPL', 4);
  expect(p.shares('AAPL')).toBe(6);
});

// 2.5 ... the count() method returns the number of unique stock symbols in the portfolio.

test('count returns number of unique stocks', () => {
  const p = new StockPortfolio();
  p.buy('AAPL', 5);
  p.buy('TSLA', 10);
  expect(p.count()).toBe(2);
});

// 2.6 ... stocks with zero shares are removed from the portfolio to ensure only owned stocks
// remain.

test('stock is removed when shares become zero', () => {
  const p = new StockPortfolio();
  p.buy('AAPL', 5);
  p.sell('AAPL', 5);
  expect(p.count()).toBe(0);
  expect(p.isEmpty()).toBe(true);
});

// 2.7 ... the shares() method returns the number of shares for a given symbol, or zero if the 
// stock is not present.

test('shares returns 0 if stock not owned', () => {
  const p = new StockPortfolio();
  expect(p.shares('GOOG')).toBe(0);
});

// 2.8 ... the sell() method throws an error when attempting to sell more shares than are owned.

test('cannot sell more shares than owned', () => {
  const p = new StockPortfolio();
  p.buy('AAPL', 5);

  expect(() => {
    p.sell('AAPL', 10);
  }).toThrow('Not possible to sell this number of shares.');
});

// Here are some edge cases ...

// Edge Case #1 ... sells the exact number of shares should that remove the stock from the portfolio 
// completely.

test('selling exact amount removes stock', () => {
  const p = new StockPortfolio();
  p.buy('MSFT', 2);
  p.sell('MSFT', 2);
  expect(p.shares('MSFT')).toBe(0);
  expect(p.count()).toBe(0);
});

// Edge Case #2 ... this tests to ensure that any operation on one stock should not affect other 
// stocks in the portfolio.

test('multiple stocks handled independently', () => {
  const p = new StockPortfolio();
  p.buy('AAPL', 5);
  p.buy('TSLA', 3);
  p.sell('AAPL', 2);
  expect(p.shares('AAPL')).toBe(3);
  expect(p.shares('TSLA')).toBe(3);
});

// Reflection on TDD Process ...
// In this asignment, I follwoed the test-driven development approach by writing tets before 
// implementing each feature. At first, it required more planning because I had to think about 
// expected outcomes before writing the actal code. Moreover, I'm fairly new to using Jest, 
// so it was time consuming to double check my unit test template and ensure it was working 
// as it should be. Yet, this approach helped ensure that each part of the system worked 
// correctly before moving on the next feature. The 'Red-Green-Refactor' cycle made it easier 
// to identify bugs early and improve the strucutre of the code. Overall, I believe that TDD 
// is a valuable practice as it leads to more reliable and maintainable code, even though it 
// feels slower in the beginning (& throughout the process for me).