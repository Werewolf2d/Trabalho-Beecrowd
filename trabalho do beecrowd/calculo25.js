var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

for (let senha of lines) {
  if (Number(senha) === 2002) {
    console.log("Acesso Permitido");
    break;
  }
  console.log("Senha Invalida");
}
