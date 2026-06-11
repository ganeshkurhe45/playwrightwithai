const str = "Ganesh is automation tester";

const words = str.split(" ");

// Find smallest and largest word index
let minIndex = 0;
let maxIndex = 0;

for (let i = 1; i < words.length; i++) {
  if (words[i].length < words[minIndex].length) {
    minIndex = i;
  }

  if (words[i].length > words[maxIndex].length) {
    maxIndex = i;
  }
}

// Reverse smallest word
words[minIndex] = words[minIndex]
  .split("")
  .reverse()
  .join("");

// Reverse largest word
words[maxIndex] = words[maxIndex]
  .split("")
  .reverse()
  .join("");

console.log(words.join(" "));