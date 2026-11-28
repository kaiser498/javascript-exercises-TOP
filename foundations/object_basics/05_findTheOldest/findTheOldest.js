const findTheOldest = function (arr) {
    for (let person of arr) {
        if (!("yearOfDeath" in person)) {
            person.yearOfDeath = (new Date().getFullYear())
        }
    }
    arr.sort((a, b) => (
        (b.yearOfDeath - b.yearOfBirth)) - (a.yearOfDeath - a.yearOfBirth)
    )
    return arr[0]

};

// Do not edit below this line
module.exports = findTheOldest;
