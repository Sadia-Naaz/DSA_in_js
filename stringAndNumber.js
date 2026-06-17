let a = 10;
let b = 20;
console.log("sum of a & b is"+a+b);
console.log("sum of a and b is "+(a+b));
console.log(a+b+" is the sum of a and b");

console.log("1"+1);
// concatination

//Type Coersion ///////////////////////////////////////////////
console.log(Number("1")+1);
//adding after type coersion
console.log("1"-1);
// subtration does only one job that is subtracting two numbers
// for this first "1" is type casted to 1 by js engine
// after that subtracted from number 1;

//taking user input

let age = prompt("what is your age?");
console.log(age,"type "+typeof(age));

let age1 = Number(prompt("what is your age in number?"));
console.log(age1,typeof(age1)); 

