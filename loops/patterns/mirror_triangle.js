let n =5;
// for(let i =1;i<=n;i++){
//     for(let j =0;j<n-i;j++){
//         process.stdout.write("   ");
//     }
//     for(let j = 0;j<i;j++){
//         process.stdout.write(" * ");
//     }
//     console.log();
// }

//method 2;

for(let i =0;i<n;i++){
    for(let j =0;j<n;j++){
        if(i+j>=n-1){
          process.stdout.write(" * ")
        }
        else{
            process.stdout.write("   ")
        }
    }
    console.log();
}