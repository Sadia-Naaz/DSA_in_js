const prompt  = require("prompt-sync")();
const pr = prompt("enter a digit to reverse: ");
let num  = Number(pr);
let rev = 0;
//1234
while(num>0){
    let rem = num%10;
    //rev = 0 + 4
    //rev = 4*10+3=>40+3=>43
    //rev = 43*10+2=>432
    //rev = 432*10+1=>4321
    rev = rev*10+rem
    num = num/10;
}
console.log(rev);