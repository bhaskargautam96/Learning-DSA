
const array =[10, 5, 8, 20, 3, 7];

function findFirstLargestNumber(arr) {
    let largestNumber = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largestNumber) {
            largestNumber = arr[i];
        }
    }
    return largestNumber;

}
console.log(findFirstLargestNumber(array)); // Output: 20
