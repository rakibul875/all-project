function wood(chairNumber,tableNumber,bedNumber){
    const parChairWood=5;
    const parTableWood=8;
    const parBedWood=15;

    const totalChairWood=chairNumber*parChairWood;
    const totalTableWood=tableNumber*parTableWood;
    const totalBedWood=bedNumber*parBedWood;
    const totalConst=totalChairWood+totalTableWood+totalBedWood;
    return totalConst;
    
}
const result=wood(10,20,40);
console.log(result)