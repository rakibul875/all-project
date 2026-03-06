// if  you don't know your  BMI, use this
var width = 60
var height = 5.6
var m = height * 0.3048
var BMI= width/(m*m)
// if  you know your BMI, use this 

// var BMI = 10

if(BMI<18.5){
    console.log("you are underweight.")
}

else if(BMI >= 18.6 && BMI <=24.9){
    console.log("you are normal.")
}
    
else if(BMI>=25 && BMI<=29.9){
    console.log("You are overweight")
}
else{
    console.log("You are Obese")
}
