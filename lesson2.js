const numbers = [ 1, 2, 3, 4, 5];
for ( const number of numbers ) {
    console.log(number);
}
function double (a) {
    return a * 2;
};
console.log(double(5));
for ( const number of numbers) {console.log(double(number));

}