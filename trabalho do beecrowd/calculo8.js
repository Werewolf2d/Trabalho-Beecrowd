var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var v = input.trim().split(/\s+/).map(Number);

let peca1 = v[1];
let numerop1 = v[2];

let peca2 = v[4];
let numerop2 = v[5];

let precototal = peca1 * numerop1 + peca2 * numerop2;

console.log("VALOR A PAGAR: R$ " + precototal.toFixed(2));