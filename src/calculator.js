#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add (+)       - Adição (addition)
 *   subtract (-)  - Subtração (subtraction)
 *   multiply (x)  - Multiplicação (multiplication)
 *   divide (/)    - Divisão (division; divisão por zero gera erro)
 *
 * Uso:
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 2   # 3
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 2    # 5
 */

// Adição
function addition(a, b) {
  return a + b;
}

// Subtração
function subtraction(a, b) {
  return a - b;
}

// Multiplicação
function multiplication(a, b) {
  return a * b;
}

// Divisão
function division(a, b) {
  if (b === 0) throw new Error('Divisão por zero não é permitida.');
  return a / b;
}

const operations = {
  add: addition,
  subtract: subtraction,
  multiply: multiplication,
  divide: division,
};

// Símbolos aceitos como apelidos das operações
const aliases = { '+': 'add', '-': 'subtract', x: 'multiply', '*': 'multiply', '/': 'divide' };

function calculate(op, a, b) {
  const name = aliases[op] || op;
  const fn = operations[name];
  if (!fn) throw new Error(`Operação inválida: "${op}". Use: add, subtract, multiply, divide.`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('Os operandos devem ser números válidos.');
  return fn(a, b);
}

function main(argv) {
  const [op, rawA, rawB] = argv;
  if (!op || rawA === undefined || rawB === undefined) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide> <a> <b>');
    return 1;
  }
  try {
    console.log(calculate(op, Number(rawA), Number(rawB)));
    return 0;
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    return 1;
  }
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));

module.exports = { calculate, addition, subtraction, multiplication, division };
