let n =6;

for(let i=1;i<=n;i++){
    let ascii = 65;
    //I have initialized asciii value here to reset it after every ith iteration
    for(let j=0;j<i;j++){
    process.stdout.write(String.fromCharCode(ascii)+" ");
    ascii++;
    }
    console.log(" ");
};
