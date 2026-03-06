const hight = [10, 20, 30, 40, 20, 10, 40,100,6]
function number_max(number) {
    let result = number[0]
    for (let num of number) {
        if(num<result){
            result=num
        }
    }
    return result
}
let result = number_max(hight);
console.log(result)