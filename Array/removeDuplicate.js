const array = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]; // Remove Duplicate Sorted Array In Non-decreasing Order

const removeDuplicates = (arr) => {
  if (arr.length == 1) return arr;
  let x = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > arr[x]) {
      x++;
      arr[x] = arr[i];
    }
  }
  return x+1;
};

console.log(removeDuplicates(array));
