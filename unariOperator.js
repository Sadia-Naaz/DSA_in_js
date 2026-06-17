let i = 11;
console.log(i++);
let b = i;
console.log(b);
console.log(++i);
console.log(i);
console.log(true+1);//true is considered as 1

// let a = 11++;
// SyntaxError: Invalid left-hand side expression in postfix operation
// console.log(a);

let a =10;
let c = ++(a++);
//let c = ++(10)
//we can not perform prefix or post fix on constants
console.log(c);
