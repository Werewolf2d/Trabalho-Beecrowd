var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let positivos = 0;

for (let i = 0; i < 6; i++) {
    let valor = parseFloat(lines[i]);
    if (valor > 0) {
        positivos++;
    }
}

console.log(positivos + ' valores positivos');
