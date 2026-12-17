const products = [
    { name: 'laptop', price: 1000 },
    { name: 'phone', price: 500 },
    { name: 'tablet', price: 750 }
];
const total = products.reduce((sum,product) => sum + product.price, 0);
const laptop = products.find((product) => product.name === "laptop");
const { name, price} = products[1];
const moreProduct = [ ...products, { name : 'ps5', price : 800}];
console.log(total);
console.log(laptop);
console.log(name, price);
console.log(moreProduct);