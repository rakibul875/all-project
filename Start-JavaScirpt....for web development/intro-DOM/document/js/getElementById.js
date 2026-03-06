let ID=document.getElementById("Name")
console.log(ID.innerText)
let Class=document.getElementsByClassName("all-heading") 
for(const element of Class){
    console.log(element.innerText)
    element.style.color="red"
    element.style.backgroundColor="green"
}

let span=document.querySelector(".first-class span")
console.log(span)
let allSpan=document.querySelectorAll(".first-class span")
for(let span of allSpan){
    console.log(span)
}

