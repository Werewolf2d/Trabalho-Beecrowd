var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

let N = Number(lines[0]);
let idx = 1;

for (let i = 0; i < N; i++) {
  let [x, y] = lines[idx++].split(' ').map(Number);
  if (y === 0) {
    console.log("divisao impossivel");
  } else {
    console.log((x / y).toFixed(1));
  }
}