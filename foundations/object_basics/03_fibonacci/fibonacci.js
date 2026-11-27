const fibonacci = function (num) {
    if (num == 0 || Number.isNaN(num) || !(Number.isFinite(num)) || num < 0) {
        return "OOPS";
    }
    let accumulator = 0;
    let numArr = [1]
    for (let i = 0; i < num; i++) {
        numArr.push(numArr[i] + accumulator);
        accumulator = numArr[i];
    }
    return numArr[num - 1]
}
// Do not edit below this line
module.exports = fibonacci;
