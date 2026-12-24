let str = "javascript";
let frequency = {};

for (let char of str) {
    frequency[char] = (frequency[char] || 0) + 1;
}

console.log(frequency);
