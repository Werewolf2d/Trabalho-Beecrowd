var input = require('fs').readFileSync('/dev/stdin', 'utf8');
let B = parseInt(input);

for (let C = 2; C <= B; C += 2) {
  console.log(C + "^2 = " + (C * C));
}