
const number =12321;

const isPalindrome = (num) => {
    if(num <0) return false; // Negative numbers are not palindromes
    num= Math.abs(num)
    let reversedNum = 0;
    while (copyNum > 0) {
        const lastDigit=num % 10;
        reversedNum = reversedNum * 10 + lastDigit;
        num = Math.floor(num / 10);
    }
    return reversedNum === num;

}