function string_voile(str){
   let small = str.toLowerCase()
    let voile=["a","e","i","o","u",]
    let count=0;
    for(let i=0;i<small.length;i++){
       if(voile.includes(small[i])){
        count++
       }
    
    }
    return count
}
let result = string_voile("Rakibul Islam Asik")
console.log(result)