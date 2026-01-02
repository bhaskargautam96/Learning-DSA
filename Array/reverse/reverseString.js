const array = ["H", "e", "l", "l", "o"];

function reverseString(s) {
  let firstInd = 0;
  let lastInd = s.length - 1;
  for (let i = 0; i < Math.floor(s.length) / 2; i++) {
    [s[firstInd], s[lastInd]] = [s[lastInd], s[firstInd]];
    lastInd = lastInd - 1;
    firstInd = firstInd + 1;
  }
  return s;
}

// // Second Way to do reverse string in array using of while loop
// const reverseString =(s)=>{
//     let first =0
//     let last = s.length-1
//     while(first<last){
//         [s[first],s[last]]=[s[last],s[first]]
//     }

//     return s
// }


console.log(reverseString(array));
