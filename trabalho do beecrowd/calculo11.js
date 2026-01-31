var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var v = input.trim().split(/\s+/).map(Number);

let NUMBER= parseInt(v[0]);
let HOUR = parseInt(v[1]);
let km = (NUMBER * HOUR)
let litragem = km / 12

console.log(litragem.toFixed(3))
