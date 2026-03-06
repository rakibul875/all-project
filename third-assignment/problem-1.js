function newPrice(currentPrice, discount) {
    
    if (typeof currentPrice !== "number" || typeof discount !== "number" || discount > 100) {
        return "Invalid"
    }
    let discountPrice=(currentPrice*discount)/100
    let discountAmount= currentPrice-discountPrice
    let discountCount=discountAmount.toFixed(3)
    return discountCount
}
