var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

let x = Number(lines[0]);
let y = Number(lines[1]);

let inicio = Math.min(x, y);
let fim = Math.max(x, y);
let soma = 0;

for (let i = inicio; i <= fim; i++) {
  if (i % 13 !== 0) soma += i;
}

console.log(soma);
