let n = 5;
for(let i =0;i<n;i++){
    let oddCount = 2*i-1;
    //we are making the termination odd so that our inner will run odd times for palindrome number
    for(let j =0;j<n-i+1;j++){
        process.stdout.write(" ");
    } 
    for(let j =1;j<=i;j++){
    process.stdout.write(j+"")
    }
    for(let j=i-1;j>=1;j--){
         process.stdout.write(j+"")
    }
    console.log();
}