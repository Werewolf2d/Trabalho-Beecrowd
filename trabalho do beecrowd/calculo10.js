var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

const fs = require('fs');

let distancia = parseInt(fs.readFileSync(0, 'utf8').trim());
let tempo = distancia * 2;

console.log(tempo + " minutos");