var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var v = input.trim().split(/\s+/).map(Number);

let A= parseInt(v[0]);
let B = parseInt(v[1]);
let C= parseInt(v[2]);
let D = parseInt(v[3]);

if (
  B > C &&
  D > A &&
  (C + D) > (A + B) &&
  C > 0 &&
  D > 0 &&
  A % 2 === 0
) {
  console.log("Valores aceitos");
} else {
  console.log("Valores nao aceitos");
}
