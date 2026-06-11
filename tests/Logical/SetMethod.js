// Set: Set is a collection of unique values. It does not allow duplicate values.

// Array for single
const numbers = [10, 20, 30, 20, 40, 10, 50];

console.log("Original Array:");
console.log(numbers);

// Remove duplicates using Set
const uniqueNumbers = [...new Set(numbers)];

console.log("After Removing Duplicates:");
console.log(uniqueNumbers);
console.log(uniqueNumbers.includes(20)); // Check if 20 is in the uniqueNumbers array

// find out duplicate values in the array 
const duplicates = numbers.filter((item, index) => numbers.indexOf(item) !== index);
console.log("Duplicate Values:");
console.log([...new Set(duplicates)]); // Using Set to get unique duplicate values



// String for single
const name = "Ganesh Kurhe";

console.log("Original String:");
console.log(name);
console.log(name[3]); // Accessing character at index 3
// Remove duplicate characters
const uniqueString = [...new Set(name)].join("");

console.log("After Removing Duplicates:");
console.log(uniqueString);
console.log(uniqueString.includes("e")); // Check if "e" is in the uniqueString