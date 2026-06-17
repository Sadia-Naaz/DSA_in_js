const prompt  = require("prompt-sync")();

const pr = prompt("enter a number to calculate factorial");

const num = Number(pr);
if(num === null){
    console.log("prompt is cancelled");
}
else{
    if(isNaN(num)){
        console.log("NaN can not be proceeded!");
    }
    else{
        let fact=1;
        for(let i = 1 ;i<=num;i++){
        fact = fact*i;
        }
        console.log(fact);
    }
}