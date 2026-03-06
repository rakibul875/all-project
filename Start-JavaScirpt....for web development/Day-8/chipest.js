const mobiles=[
    {name:"oppo",price:12000,color:'black',camera:"12 mpx"},
    {name:"symphony",price:12500,color:'black',camera:"12 mpx"},
    {name:"poco",price:100,color:'black',camera:"12 mpx"},
    {name:"samsung",price:12400,color:'black',camera:"12 mpx"},
    {name:"Iphone",price:150000,color:'black',camera:"12 mpx"},
]

function min_price(mobile){
    let result=mobile[0]
    for(let phone of mobile){
        if(phone.price < result.price){
            result=phone
        }
    }
    return result
}
const result=min_price(mobiles)
console.log(result)

console.log("-------------------------------------------------------")

