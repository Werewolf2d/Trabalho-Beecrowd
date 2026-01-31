var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

let [inicio, fim] = lines[0].split(' ').map(Number);
let duracao;
if (inicio < fim) {
  duracao = fim - inicio;
} else {
  duracao = 24 - inicio + fim;
}

console.log("O JOGO DUROU " + duracao + " HORA(S)");
