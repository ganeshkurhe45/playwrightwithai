// count the number of vowels in the string
let demo = " My name is Ganesh Kurhe";
let Vowel1 = ['a', 'e', 'i', 'o', 'u'];
let final = {};

for ( let vowel2 of Vowel1 )
{
    let count = 0;
    for (let char of demo)
    {
        
        if (char.toLowerCase() === vowel2)
        {
            count++;
        }
        final[vowel2] = count;
    }
}
console.log(final);