let str = "Hello World";

let result = str.replace(/[aeiou]/gi, "@"); // to replace all vowels with @ symbol
let RevRep = result.split("").reverse().join("");

let result2 = str.replace(/[aeiou]/gi, ""); // to remove all vowels from the string
let RevRep2 = result2.split("").reverse().join("");

let result3 = str.replace(" ", ""); // to remove space from the string
let RevRep3 = result3.split("").reverse().join("");

console.log(RevRep);
console.log(RevRep2);
console.log(result3);
console.log(RevRep3);
