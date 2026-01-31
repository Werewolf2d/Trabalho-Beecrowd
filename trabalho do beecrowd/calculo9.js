var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let X = parseInt(lines[0]);
let Y = parseFloat(lines[1]);

let consumo = (X / Y).toFixed(3);

console.log(consumo + ' km/l');