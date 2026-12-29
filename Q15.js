const numbers = [7, 12, 9, 4];
let biggest = numbers[0];

for (let number of numbers) {
  if (number > biggest) {
    biggest = number;
  }
}

console.log(biggest);

//Biggest number

