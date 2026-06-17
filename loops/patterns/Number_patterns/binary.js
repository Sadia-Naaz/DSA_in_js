let n =5;
let binary = 1
for(let i =0;i<n;i++){
    for(let j =0;j<i+1;j++){
        process.stdout.write(binary+" ");
        if(binary==0){
        binary=1;
       }
       else{
        binary=0
       }
    }
    console.log();
}