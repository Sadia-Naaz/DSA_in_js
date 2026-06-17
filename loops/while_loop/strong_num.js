const prompt = require("prompt-sync")();
const pr = prompt("enter a number to check weather it is a strong number or not?");
let num = Number(pr);
//strong number = 154 = !1+!5+!4===154 
let sum =0;
let copy =num;
while(num>0){
    
    let digit = num%10;
    let fact = 1;
     for(let i =1;i<=digit;i++){
        fact= fact*i;
        console.log(fact)
     }
     sum = sum +fact;
     console.log(fact,sum);
     num = Math.floor(num/10);
     console.log("num",num);
}
if(sum==copy){
        console.log("it is a strong number!");
}else{
    console.log(`${copy} is not a strong number`);
}
