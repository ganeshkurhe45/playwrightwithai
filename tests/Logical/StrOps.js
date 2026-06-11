let name = "javascript";
console.log(name);

// toUpperCase method is used to convert the string to uppercase,
name = name.toUpperCase();
console.log(name);

// toLowerCase method is used to convert the string to lowercase,
name = name.toLowerCase();
console.log(name);

// To reverse the string, we can use split, reverse and join method.
let Revname = " ";
Revname = name.split("").reverse().join("");
console.log(Revname);

// Vowel find in the string
let Vowel = name.match(/[aeiou]/gi);
console.log(Vowel);

// Remove vowels from the string
let noVowel = demo.replace(/[aeiou]/gi, '');
console.log(noVowel);

// Remove duplicates characters from the string
let str = "My name is Naredra Modi";
let uniqueChars = [...new Set(str)].join('');
console.log(uniqueChars);
