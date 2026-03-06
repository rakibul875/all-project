function odd(number){
    if(number %2 !==0){
        number=number*2
        return number
    }

    else{
        number=number/2 
        return number 
    }
  
}
let result=odd(30)
console.log(result)