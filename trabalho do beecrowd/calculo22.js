var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

let N = Number(lines[0]);
let idx = 1;

for (let i = 0; i < N; i++) {
  let [a, b, c] = lines[idx++].split(' ').map(Number);
  let media = (a*2 + b*3 + c*5) / 10;
  console.log(media.toFixed(1));
}