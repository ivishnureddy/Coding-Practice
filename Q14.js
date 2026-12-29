const countVowels = (str) => (str.match(/[aeiou]/gi) || []).length;

console.log(countVowels("Hello World")); // 3
console.log(countVowels("rhythm"));      // 0


//count a vowels
