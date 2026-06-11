// Need to remove duplicates from two arrays and merge them together

const a = [1, 3, 4, 5, 6, 2];
const b = [2, 4, 5, 7, 8, 1];

console.log("Array A:", a);
console.log("Array B:", b);

// Merge both arrays and remove duplicates
const uniqueValues = [...new Set([...a, ...b])];

console.log("After Removing Duplicates:");
console.log(uniqueValues);

// ==================================================================================================

// Need to remove duplicates from a string and merge them together
const str1 = "Hello World";
const str2 = "JavaScript is awesome";   
console.log("String 1:", str1);
console.log("String 2:", str2);

// Merge both strings and remove duplicates
const uniqueChars = [...new Set([...str1, ...str2])].join("");

console.log("After Removing Duplicates:");
console.log(uniqueChars);
