
const number = 1234567890;

const reverseNumber = (num) => {
    const isNegative = num < 0;
    num = Math.abs(num);
    let reversedNum = 0;
    while (num > 0) {
        const digit = num % 10;
        reversedNum = reversedNum * 10 + digit;
        num = Math.floor(num / 10);
    }
    return isNegative ? -reversedNum : reversedNum;
}