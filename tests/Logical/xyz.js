let str = "HI how are you guys";
str = str.replace(/[aeiou]/gi, '');
str = str.replace(' ', '');
console.log(str);