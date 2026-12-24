const dice = Math.floor(Math.random() * 6) + 1;
console.log('You rolled a ' + dice);

if (dice == 6) {
  console.log('You got 6!🥳');
} else {
  console.log('Try again');
}
