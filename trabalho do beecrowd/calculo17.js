var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let cont = 0, soma = 0;

for (let i = 0; i < 6; i++) {
  let v = parseFloat(lines[i]);
  if (v > 0) {
    cont++;
    soma += v;
  }
}

console.log(cont + " valores positivos");
console.log((soma / cont).toFixed(1));