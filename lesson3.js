const prices = [ 5, 20, 26, 18, 30];
const withTax = prices.map((price) => price * 1.25);
const cheap =prices.filter((price) => price < 20);
const book = {
    title : "black swan",
    pages : 500,
    read: false,
};
console.log(withTax);
console.log(cheap);
console.log(`The book ${book.title} have ${book.pages} pages. `);
