let arr = [10, -5, 0, 20, -8, 0, 15, -2];

let positive = 0;
let negative = 0;
let zero = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] > 0) {
    positive++;
  } else if (arr[i] < 0) {
    negative++;
  } else {
    zero++;
  }
}

console.log("Positive numbers:", positive);
console.log("Negative numbers:", negative);
console.log("Zero numbers:", zero);
