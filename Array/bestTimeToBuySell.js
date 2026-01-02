const prices = [2, 4, 1, 3, 5, 6, 7];

function maxProfit(price) {
  let smallest = price[0];
  let maxProfit = 0;
  for (let i = 0; i < price.length; i++) {
    if (price[i] < smallest) {
      smallest = price[i];
    } else if (maxProfit < price[i] - smallest) {
      console.log(maxProfit);
      maxProfit = price[i] - smallest;
    }
  }
  return maxProfit;
}

console.log(maxProfit(prices));
