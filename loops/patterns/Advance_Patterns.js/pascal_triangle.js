let n =5;

for(let i =0;i<n;i++){
    // for(let j =0;j<n/2+1;j++){
    //     process.stdout.write("-");
    // }
    for(let j =0;j<i+1;j++){
        if(j==0 || i==j){
            process.stdout.write("1");
        }
        console.log();
    }
}