// let string="Rakibul Islam Ashik"
// let count=0
// for(i=0;i<string.length;i++){
//     let letter=string[i]
//     if(letter.toLowerCase()=="a"){
//         count++
//     }
// }
// console.log(count)


// let str2 = "Rakibul Islam Ashik"
// let num=str2.toLowerCase().includes("a")
// console.log(num)

// let letter="Rakibul Islam Ashik"
// let count=0
// for(let num of letter){
//     if(num ==="a"|| num === "A"){
//         count++
//     }
// }
// console.log(count)
// let num=1;
// while(num<100){
//     if(num%2==0){
//         console.log(num)
//     }    
//     num++
// }

// let num="Rakibul Islam Ashik"
// let numsmall=num.toLowerCase()
// let voile=["a", "e", "i","o","u"]
// let ispreasent=true
// for (let index = 0; index < voile.length; index++) {
//     const element = voile[index];
//     const isexjict=numsmall.includes(element)
//     if(isexjict==false){
//         ispreasent=false
//     }

// }
// console.log(ispreasent)  

// const num ="Rakibul Islam Ashik"
// let count=0;
// for(let letter of num){

//     if(letter==="a" || letter==="A"){
//         count++
//     }
// }
// console.log(count)

// const str="Education is the most powerful weapon which you can use to change the world. It provides a unique opportunity for every person to build a bright future. We must focus on our goals with great patience and work hard to achieve success in life."
// const smallLetter=str.toLowerCase()
// const voile=["a","e","i","o","u"]
// let isAllVoile=true
// for(let index=0; index<voile.length ; index++){
//     const element=voile[index]
//     const isvoile=smallLetter.includes(element)
//     if(isvoile===false){
//         isAllVoile=false
//     }
// }
// console.log(isAllVoile)

// const nam="Rakibul Islam Ashik"
// const small=nam.toLowerCase()
// const array=["a","e","i","o","u"]
// let isvoile=true
// for(let count=0; count<array.length;count++){
//     const element=array[count]
//     const istrue=small.includes(element)
//     if(istrue==true){
//         isvoile=true
//         break
//     }
// // }
// console.log(isvoile)

// let text = "xX is mixed with Xx in this example"
// if (text.includes("x")) {
//     text = text.replaceAll("x", "y")
// }
// if (text.includes("X")) {
//     text = text.replaceAll("X","Y")
// }

// console.log(text)

// let num= "tha first academy and sunraj academy"
// let str=num.split(" ")
// let firstLetter=" "
// for(let i=0;i<str.length;i++){
//     let letter=str[i]
//     let cap=letter[0].toUpperCase()+letter.slice(1)
//     firstLetter += cap+" "
// }
// console.log(firstLetter.trim())

// let val= "my village name is jongoldi my jela is sherpur my thana is sherpur sader "
// //str theke arrey te poriborton 
// let str=val.trim().split(" ")
// //man rakhar jonno notun variyable
// let sol=""
// //loop chalanu jonno
// for(let i=0;i<str.length;i++){
//     //protita string ke ekta var. rakha 
//     let letter=str[i]
//     //index dore kaj
//     let cap=letter[0].toUpperCase()+letter.slice(1)
//     //sol va. stor kora 
//     sol+= cap+" "
// }
// console.log(sol.trim())

// let num ="rakibul islam Ashikeo"
// let lwo=num.toLowerCase()
// let voile=["a","e","i","o","u"]
// let isall=true

// for(let i=0; i<voile.length; i++){
//     let isvoile=voile[i]
//     let voiletr=lwo.includes(isvoile)
//     if(voiletr===false){
//         isall=false
//     }
// }
// console.log(isall)

// let num="rakibul islam ashik"
// let str=num.split(" ")
// let upperString=""
// for(i=0; i<str.length; i++){
//     let letter=str[i]
//     let uppercase=letter[0].toUpperCase()+letter.slice(1)
//     upperString+=uppercase+" "
// }
// console.log(upperString)

// let string="Rakibul Islam Ashik"
// let lower=string.toLowerCase()
// let voile=["a","e","i","o","u"];
// let voileall=true
// for(i=0;i<voile.length;i++){
//     let isvoile=voile[i];
//     let letter=lower.trim().includes(isvoile);
//     if(letter==false){
//         voileall=false
//         break
//     }
// }
// console.log(voileall)

