var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

for (let line of lines) {
  let [x, y] = line.split(' ').map(Number);
  if (x === y) break;
  console.log(x < y ? "Crescente" : "Decrescente");
}
