var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

const fs = require("fs");

let entrada = fs.readFileSync(0, "utf8").trim().split("\n");

let a = parseInt(entrada[0]);
let b = parseInt(entrada[1]);

let PROD = a * b;

console.log("PROD = " + PROD);
