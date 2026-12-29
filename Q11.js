let arr = [10, 50, 20, 80, 40, 60];

let unique = [...new Set(arr)];
unique.sort((a, b) => b - a);

console.log("Third largest:", unique[2]);

//third largest number
