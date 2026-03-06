function count_number(number_array) {
    let num = number_array.length
    count = 0;
    for (let i=0; i<num;i++) {
        if(number_array[i]===5){
            count++
        }
    }
    return count
}
let  result= count_number([5, 6, 11, 12, 98, 5])
console.log(result)