const numbers =  [10, 20, 30, 40, 50, 60, 70, 80];
const slice = numbers.slice(2,7);
// console.log(slice);
// console.log(numbers);

const parts = numbers.splice(2,7, 888, 990);
console.log(parts);
console.log(numbers);