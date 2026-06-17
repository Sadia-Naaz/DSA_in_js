let n =5 ;
//pyramid = inverted right + inverted left
for(let i =0;i<n;i++){
    //space for right triangle
    for(let j =0;j<i;j++){
    process.stdout.write(" ");
    //star
    }
    for(let j =0;j<n-i;j++){
        process.stdout.write("*");
    }
    //right inverted triangle
    //stars
    for(let j =0;j<n-i-1;j++){
        process.stdout.write("*");
    }
    console.log();
}