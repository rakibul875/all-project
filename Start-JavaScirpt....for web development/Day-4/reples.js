let a = ("next year neXt my")
if(a.includes("x")){
    a= a.replaceAll("x","y")
}
if(a.includes("X")){
    a= a.replaceAll("X","Y")
}
console.log(a)