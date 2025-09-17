//without curly brackets(explicit functions)
// const sq = (i)=>
//  i+i;
// ;
//  console.log(sq(10));
let nums=[5,6,7,8];
  nums.forEach((num,i)=>{
    
  console.log(num,i);
 }
  )
    
let x=nums.map((num,index) => (index+" "+num))
console.log(x);
let y=nums.map((num)=>(num+num))
console.log(y);

let z=nums.map((num)=>(num))
console.log(z);
  




