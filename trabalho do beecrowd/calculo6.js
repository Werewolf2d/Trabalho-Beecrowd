var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

const fs = require("fs");
const [A, B, C, D] = fs.readFileSync(0, "utf8").trim().split(/\s+/).map(Number);

console.log("DIFERENCA = " + (A * B - C * D))
