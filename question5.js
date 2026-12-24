 let dice = Math.ceil(Math.random()*6);
console.log(dice);
let count = 1;

while (dice != 6) {
  dice = Math.ceil(Math.random()*6);
  console.log(dice);
  count += 1;
}

console.log('You got 6!');
console.log('You rolled',count,'times');
