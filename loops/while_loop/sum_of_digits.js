// let i =0;//start
// while(i<22){//condition
//     console.log(i);
//     i++;//increment
// };
// when do we use while and when for?

// for loop is used in those scenarios when we know till when we have to run the loop.
//means for is used when the range is given
//while loop is used when the loop termination is depeneds on a specific condition and loop will not get
// terminated untill and unless the condition is met.

//sum of digits;

let prompt = require("prompt-sync")();
let pr = prompt("enter a number to calculated the sum using while loop : ");
let num = Number(pr);

let i = 0;
let sum =0;
while(num>0){
    let rem = num%10;
    sum = sum +rem;
    num = Math.floor(num/10);
}
console.log(sum);
