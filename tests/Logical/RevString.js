let Name = "Ganesh Kurhe";
let RevName = "";

// Split method is used to split the string into array of characters, 
// then we reverse the array and join it back to string.
RevName = Name.split("").reverse().join("");
console.log(RevName);

// Vowel find in the string
let Vowel = Name.match(/[aeiou]/gi);
console.log(Vowel);