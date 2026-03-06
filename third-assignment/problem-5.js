function  analyzeText(str) {
    if(typeof str !=="string" || str.length===0){
        return "Invalid"
    }
    let strArray=str.split(" ")
    let strJoin=strArray.join("")
    let letter=strJoin.length
    let longWord=""
    for(let i=0;i<strArray.length;i++){
        let str=strArray[i]
        if(str.length>longWord.length){
            longWord=str
        }
    }
   return{
    longwords:longWord,
    token: letter
   }
}
