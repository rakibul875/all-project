const numbers=[10,24,27,1,25,20]
function odd_ava(numbers){
    const odd=[]
    for(let num of numbers){
        if(num%2 !==0){
            odd.push(num)
        }
    }
    let sum=0
    for(let number of odd){
        sum=sum+ number
    }
    let oddLength= odd.length
    let avg=sum/oddLength
    return avg
}
const result=odd_ava(numbers)
console.log(result)

