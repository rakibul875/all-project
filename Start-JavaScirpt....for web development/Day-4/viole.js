let string = ("Rakibul Islam Ashik")
let lower= string.toLowerCase()
const vowels = ["a", "e", "i", "o", "u"];
let isAllpresent= true
for (let index = 0; index < vowels.length; index++) {
    const element = vowels[index];
    const isexjist=lower.includes(element)
    if(isexjist==false){
        isAllpresent=false
    }
}
console.log(isAllpresent)