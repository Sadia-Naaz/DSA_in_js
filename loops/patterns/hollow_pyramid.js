let n =9;

for(let i =0;i<n;i++){
    for(let j =0;j<2*n-1;j++){

      if(i+j==n-1 || i==n-1 || j-i ==n-1){
        process.stdout.write(" * ");
      }
      else{
        process.stdout.write("   ");
      }
    }

    console.log();

}