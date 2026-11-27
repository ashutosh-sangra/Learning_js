let arr = [10, 20, 30, 40, 50];

let search = 40;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] == search) {
    console.log("Index:", i);
    break;
  }
}
