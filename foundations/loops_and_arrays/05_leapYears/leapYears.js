const leapYears = function (a) {
    if (!(a % 4)) {
        if (!(a % 100)) {
            if (!(a % 400)) {
                return true;
            }
            return false;
        }
        return true;
    } else {
        return false;
    }
}

// Do not edit below this line
module.exports = leapYears;
