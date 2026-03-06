function gonoVote(array) {
       if(Array.isArray(array)===false){
        return "Invalid"
    }
    let vote={}
    for(let votes of array){
        if(vote.hasOwnProperty(votes)){
            vote[votes]++
        }
        else{
            vote[votes]=1
        }
    }
   if((vote["ha"]||0)>(vote["na"]||0)){
    return true
   }
   else if((vote["ha"]||0)===(vote["na"]||0)){
    return "equal"
   }
   else{
    return false
   }
}
