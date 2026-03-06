const mobiles2=[
    {name:"oppo",price:12000,color:'black',camera:"12 mpx"},
    {name:"symphony",price:12500,color:'black',camera:"12 mpx"},
    {name:"poco",price:100,color:'black',camera:"12 mpx"},
    {name:"samsung",price:12400,color:'black',camera:"12 mpx"},
    {name:"Iphone",price:150000,color:'black',camera:"12 mpx"},
    {name:"Iphone",price:150050,color:'black',camera:"12 mpx"},
]

function max_price(phones){
    let max=phones[0]
    for(let phone of phones){
        if(phone.price > max.price){
            max=phone
        }
    }
    return max
}
const max=max_price(mobiles2)
console.log(max)