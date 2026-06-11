let numarw = [1, 8, 4, 3, 5, 7, 6];

let Revarr = numarw.reverse().join(",");
let srt = numarw.sort(); // to sort the array in ascending order
let srtr = numarw.sort().reverse().join(",");

let large = Math.max(...numarw); // largest number in the array
// second largest number in the array
let secondLarge = numarw.filter(num => num !== large);
secondLarge = Math.max(...secondLarge);

let small = Math.min(...numarw); // smallest number in the array
console.log(large);
console.log(small);
console.log(secondLarge);

console.log(Revarr);
console.log(srt);
console.log(srtr);


