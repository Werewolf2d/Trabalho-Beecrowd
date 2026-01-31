var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

let X = Number(lines[0]);

for (let Z = 1; Z <= X; Z += 2) {
  console.log(Z);
}