const palindromes = function (str) {
    let trimmed = str.toLowerCase().replace(/[^a-z0-9]/g, "")
    let initialArr = trimmed.split("");
    let reversedStr = initialArr.toReversed().join("");
    return (trimmed == reversedStr);
}
// Do not edit below this line
module.exports = palindromes;
