var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let N = parseInt(lines[0]);

let horas = Math.floor(N / 3600);
let resto = N % 3600;

let minutos = Math.floor(resto / 60);
let segundos = resto % 60;

console.log(horas + ':' + minutos + ':' + segundos);