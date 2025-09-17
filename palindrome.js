//numbers
function palin(num){
    let ans=0;
    let temp=num
    while(num>0){
        let rem=num%10;
        
         ans=ans*10+rem;
         num=Math.floor(num/10);

    }
    return ans===temp;

}
console.log(palin(12321));

//strings
function palindrome(name){
    let reversed="";
    for(let i=name.length-1;i>=0;i--){
    reversed=reversed+name[i];
     
    }
    return reversed===name;
}
console.log(palindrome("madam"));

//reverse a string
function reverse(name){
    let reversed="";
    for(let i=name.length-1;i>=0;i--){
    reversed=reversed+name[i];
     
    }
    return reversed;
}
console.log(reverse("hello world"));
//length
function len(name){
console.log(name.length);
}
len("nnavya");
