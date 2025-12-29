
const array = [3, 5, 7, 2, 8, 6];
function findSecondLargestNumber(arr) {
    let largestNumber = -Infinity;
    let secondLargestNumber = -Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largestNumber) {
            secondLargestNumber = largestNumber;
            largestNumber = arr[i];
        } else if (arr[i] > secondLargestNumber && arr[i] !== largestNumber) {
            secondLargestNumber = arr[i];
        }
    }
    return secondLargestNumber;
}
console.log(findSecondLargestNumber(array)); // Output: 7
