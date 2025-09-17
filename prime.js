function prime(n){
    if(n<=1){
        console.log("not prime");
    }
    else if(n%2==0){
            console.log("not a prime");
    }
    else{
        console.log("prime");
    }
}
prime(5);