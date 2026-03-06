function mark_avg(number,size){
   let sum=0;
    for(let i=0;i<size;i++){
        let array1=number[i]
        sum=sum+array1  
    }
    let avg=sum/size
    return avg
}
 let result=mark_avg([100,200,300,200],4)
 console.log(result)