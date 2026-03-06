const array=["Rakibul","Islam","Ashik","shakibe","Rakibul","Ashik"]
function remove_duplieant(name){
    let unique=[];
    for(let names of name){
        let lower=names.toLowerCase()
        if(unique.includes(lower)===false){
            unique.push(lower)
        }
    }
    
    return unique
}
const result=remove_duplieant(array)
console.log(result)