var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var v = input.trim().split(/\s+/);

let NUMBER= parseInt(v[0]);
let HOUR = parseInt(v[1]);
let SALARY = parseFloat(v[2]);
let salario = HOUR * SALARY ;

console.log("NUMBER = "+ NUMBER);
console.log("SALARY = U$ "+salario.toFixed(2));
