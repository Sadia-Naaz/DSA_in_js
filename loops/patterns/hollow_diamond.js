let n =5 ;
for(let i =0;i<2*n-1 ;i++){
    for(let j = 0;j<2*n-1;j++){
      if(i+j==n-1 || j-i==n-1 || i==n-1 || i-j==n-1 || i+j==2*n+2 ){
        process.stdout.write(" * ");
      }
      else{
        process.stdout.write("   ");
      }
    }
    
    
    console.log();
}