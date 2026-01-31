var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

let alcool = 0, gasolina = 0, diesel = 0;

for (let cod of lines) {
  cod = Number(cod);
  if (cod === 4) break;
  if (cod === 1) alcool++;
  else if (cod === 2) gasolina++;
  else if (cod === 3) diesel++;
}

console.log("MUITO OBRIGADO");
console.log("Alcool: " + alcool);
console.log("Gasolina: " + gasolina);
console.log("Diesel: " + diesel);
