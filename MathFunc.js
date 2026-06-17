let a = 10.5;
let b = 10.1;
console.log(Math.round(a));
console.log(Math.round(b));
console.log(Math.floor(a));
console.log(Math.ceil(a));
console.log(Math.random());//generates random value between 0 and 1

console.log(Math.trunc((Math.random()*9000)+1000));//generates random value between 1000 and 10000
// to control the number of digits after decimal
let num = 45.21367167;
console.log(Number(num.toFixed(2)));