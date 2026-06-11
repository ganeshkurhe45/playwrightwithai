const numbers = [10, 20, 30, 20, 40, 10, 50];

// find out duplicate values in the array 
const duplicates = numbers.filter((item, index) => numbers.indexOf(item) !== index);
console.log("Duplicate Values:");
console.log([...new Set(duplicates)]); // Using Set to get unique duplicate values