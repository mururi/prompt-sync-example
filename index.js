let prompt = require('prompt-sync')();

function calculateArea(length, width) {
  console.log(length * width);
}

//
// get input from the user.
//
let length = prompt('Enter the length: ');
let width = prompt('Enter the width: ');

calculateArea(length, width);