const phone=[1000,2000,15000,12000,7000,5000,1000]
function phone_price(number){
    let result= number[0]
    for(let price of number){
        if(price<result){
            result=price
        }
    }
    return result
}

const result=phone_price(phone)
console.log("min price is: ",result)