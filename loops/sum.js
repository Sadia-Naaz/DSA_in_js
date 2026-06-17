process.stdout.write("hello ");
process.stdout.write("world ");
// sum of n natural numbers
const prompt = require("prompt-sync")();
let pr = prompt("enter a number :");
if(pr===null){
    console.log("cancelled prompt");
}else{

    
const num  = Number(pr);

if(isNaN(num)){
    console.log("NaN can not be proceeded!");
}
else{
    if(num>0){
        let sum=0; //declaring sum variable only when the number is valid else we will waste the memory
        for(let i = 1 ;i<=num;i++){
            sum = sum + i ;
        }
        console.log(sum);
    }
    else{
        console.log("please provide a +ve number greater than 0")
    }
}



}