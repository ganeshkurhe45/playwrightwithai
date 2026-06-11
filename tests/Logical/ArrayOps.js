let Arr = [1,4,3,2,5,6];
let RevArr = Arr.slice().reverse(); 
// Reverse method is used to reverse the array in place, 
// it will change the original array.
console.log(RevArr); // It will return the reversed array, 
// but it will change the original array.


//RevArr = Arr.reverse();
console.log(Arr);
// Sort method is used to sort the array in ascending order,
console.log(Arr.sort()); 

// Sort method is used to sort the array in descending order, 
// it will change the original array.

console.log(Arr.sort().reverse());

// compare the two array
let a = [2,4,6,8];
let b = [2,4,6,8];

console.log(a.toString() == b.toString()); 
// It will return true because it is comparing the string representations of the arrays.

// Even array 
 let EvenArr = Arr.filter(num => num % 2 === 0);
    console.log(EvenArr); 