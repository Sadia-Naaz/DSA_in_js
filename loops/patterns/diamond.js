//diamond pattern is the addition of left triangle +right triangle +inverted left + inverted right (less row and col)
 n = 5;

for(let i =0;i<n;i++){
    //left triangle
    //i)spaces
    for(let j =0;j<n-i-1;j++){
    process.stdout.write(" ");
    }
    for(let j =0;j<i+1;j++){
    process.stdout.write("*");
    }
    //right triangle with 1 less row;
    for(let j =0;j<i;j++){
        process.stdout.write("*");
    }
    console.log();
}
//inverted pyramid = left inverted triangle + right inverted triangle;

//left inverted triangle
for(let i=0;i<n;i++){
    for(let j=0;j<i;j++){
        process.stdout.write(" ");
    }
    for(let j =0;j<n-i;j++){ 
        process.stdout.write("*");
    }
    //right inverted triangle with one less row 
    for(let j =0;j<n-i-1;j++){
        process.stdout.write("*");
    }
    console.log()
}


