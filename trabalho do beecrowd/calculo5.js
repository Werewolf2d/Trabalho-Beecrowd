var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

const fs = require("fs");
const [A, B, C] = fs.readFileSync(0, "utf8").trim().split(/\s+/).map(Number);

console.log("MEDIA = " + ((A*2 + B*3 + C*5) / 10).toFixed(1));