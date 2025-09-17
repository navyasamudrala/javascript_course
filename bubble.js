function bubbleSort(arr){
    let n=arr.length;
    for(let i=0;i<n;i++){
        for(let j=0;j<n-i-1;j++){
            if(arr[j]>arr[j+1]){
                let temp=arr[j];
                arr[j]=arr[j+1];
                arr[j+1]=temp;
            }

        }
    }
    return arr;


};
console.log(bubbleSort([2,3,1,6,8]))
// const sq = function(num){
//     return num*num;
// }
// consle.log(sq(5));
const sq = (i)=>{
return i+i;
};
console.log(sq(10));
