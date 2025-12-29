
const number = 1234567890;

const countDigits = (num) => {
    num = Math.abs(num); // Handle negative numbers
    if (num === 0) return 1; // Special case for 0
    let count = 0;
    while (num > 0) {
        num = Math.floor(num / 10);
        count++;
    }
    return count;
}
console.log(countDigits(number)); // Output: 10
