function string(number){
   let count=0;
    for(let i=0;i<number.length;i++){
        let string_result= number[i]
        if(string_result === "0"){
            count++
        }
    }
    return count
}
let result= string("100010001001")
console.log(result)