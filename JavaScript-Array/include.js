/* find the array data check with 'includes keyword' */
const numbers = [120, 50, 80, 450, 60];
const numbers2 = [120, 150];
const plyers = ["kamal", "maink", "Ratul", "Onik"];
const hasItem = numbers.includes(60);
console.log(hasItem);

if (numbers.includes(60)) {
  console.log("number is running!");
}
if (plyers.includes("maink")) {
  console.log("maink is Plying");
}

/* create an string with .join with concat */

const allNumber = numbers.concat(numbers2);
// console.log(allNumber);
const numbs = [1, 3, 5, 7, 9, 11, 13, 15];
const joined = numbs.join(". ");
console.log(joined);

const position = numbs.indexOf(15);
console.log("position of 5:", position);

/* find of array array ta array kina kiba bogbo and keyword: Array.isArray*/
// console.log(typeof numbs);
console.log(Array.isArray(numbs));

const numbs = [1, 3, 5, 7, 9, 11, 13, 15];
const numbs = numbs.slice(1, 2);
console.log(numbs);
