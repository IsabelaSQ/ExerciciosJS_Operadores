const leia = require('readline-sync');

let salario;
salario = leia.questionFloat('Digite o salário: ');

let abono;
abono = leia.questionFloat('Digite o abono: ');

let novoSalario = salario + abono;

console.log(`Novo Salário: ${novoSalario.toFixed(2)}`)