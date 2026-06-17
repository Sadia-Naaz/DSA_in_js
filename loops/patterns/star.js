//triangle

for(let i =1;i<=5;i++){
    for(let j=0;j<i;j++){
        process.stdout.write(" * ");
       
    }
     console.log("");
};
//reverse triangle
let n = 5;
for(let i =0;i<n;i++){
    for(let j =0;j<n-i;j++){
        process.stdout.write(" * ")
    }
    console.log();//to change the line after every ith iteration
}