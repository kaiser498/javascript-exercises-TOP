const sumAll = function (num1, num2) {
    if (!(Number.isInteger(num1)
        && Number.isInteger(num2)
        && num1 > 0
        && num2 > 0)) return "ERROR";
    let newArr = [num1, num2];
    let sorted = newArr.sort((a, b) => a - b);
    let sum = 0;
    for (let i = sorted[0]; i <= sorted[1]; i++) {
        sum += i;
    }
    return sum;
};

// Do not edit below this line
module.exports = sumAll;
