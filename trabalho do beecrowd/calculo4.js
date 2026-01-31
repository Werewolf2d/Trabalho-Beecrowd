var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var v = input.trim().split(/\s+/).map(Number);

let A = v[0];
let B = v[1];

let MEDIA = (A * 3.5 + B * 7.5) / 11;

console.log("MEDIA = " + MEDIA.toFixed(5));