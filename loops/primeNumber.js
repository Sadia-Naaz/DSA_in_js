//Prime number is divisible by 1 and itself;

let prompt = require("prompt-sync")();
let pr = prompt("enter a number to check weather is it prime or not?");
let num = Number(pr);

if(isNaN(num)){
    console.log("Nan can not be proceeded")
}else{
    if(num>0){
    console.log(isPrime(num));
    }else{
        console.log("please ennter a postivie number or greater than 0!")
    }
    
function isPrime(num){
if(num===1) return false;
if(num===2)return true;
if(num%2===0)return false;
//wwe have checked till 2,so starting from 3
//a number can not be devided till its sqrt than it can never be devided further;
// so to shorten the loop and optimize the programme we will only be deviding the number till its sqrt
for(let i =3;i<=Math.floor(Math.sqrt(num));i+=2){
if(num%i===0)return false;
}
return true
}
}