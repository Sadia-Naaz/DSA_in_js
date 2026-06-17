const prompt = require("prompt-sync")();
const pr = prompt("enter a number to find its factors!");
const num = Number(pr);

if(isNaN(num)){
console.log("NaN can not be proceeded")
}
else{
    if(num>0){
    let factors = 0;
    for(let i = 1; i<=Math.floor(num/2); i++){
        // No number can be devide the number more than its half
        //12 is divisible by 2,3,4,6 and 12 
        //16 is divisible by 2,4,8 and 16 itself
        //so 6 is the half of 12 and 8 is the half of 16 so more than half can not devide
        //  the number more than itself
        //Math.floor is used to get the floor value when odd number's factors is calculated!;
    if(num%i===0){
        console.log(i);
    }
    }
    console.log(num);
}
    else{
        console.log("eneter a positive or greater than 0");
    }
    }