let n = 5;

for(let i =0 ;i<n;i++){
    //left triangle
    //spaces
    for(let j=0;j<n-i;j++){
        process.stdout.write(" ");
    }
    //stars
    for(let j =0;j<=i;j++){
        process.stdout.write("*");
    }
    //right triangle
    for(let j=0;j<i;j++){
        process.stdout.write("*");
    }
    console.log();
}