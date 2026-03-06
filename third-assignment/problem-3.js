function finalScore(omr) {
  if (typeof omr !== "object" || Array.isArray(omr) === true) {
    return "Invalid"
  }
  let markSum = 0
  for (let mark in omr) {
    markSum = markSum + omr[mark]
  }
  if (markSum !== 100 || typeof markSum === "string") {
    return "Invalid"
  }
  let right=omr.right
  let wrong=omr.wrong
  let skip=omr.skip
  let rightMark=right*1
  let wrongMark=wrong*(-0.5)
  let skipMark=skip*0
  let totalMark= (rightMark)+(wrongMark)+(skipMark)
  return Math.round(totalMark)
}



