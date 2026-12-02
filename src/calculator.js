#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add (+)       - Adição (addition)
 *   subtract (-)  - Subtração (subtraction)
 *   multiply (x)  - Multiplicação (multiplication)
 *   divide (/)    - Divisão (division; divisão por zero gera erro)
 *   modulo (%)    - Resto da divisão (módulo por zero gera erro)
 *   power (^)     - Potência (exponentiation)
 *   sqrt          - Raiz quadrada (square root; recebe um operando, negativo gera erro)
 *
 * Uso:
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 2   # 3
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 2    # 5
 *   node src/calculator.js modulo 10 3    # 1
 *   node src/calculator.js power 2 3      # 8
 *   node src/calculator.js sqrt 16        # 4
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

// Módulo: resto da divisão de a por b
function modulo(a, b) {
  if (b === 0) throw new Error('Módulo por zero não é permitido.');
  return a % b;
}

// Potência: base elevada a exponent
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Raiz quadrada de n
function squareRoot(n) {
  if (n < 0) throw new Error('Não é possível calcular a raiz quadrada de um número negativo.');
  return Math.sqrt(n);
}

const operations = {
  add: addition,
  subtract: subtraction,
  multiply: multiplication,
  divide: division,
  modulo,
  power,
  sqrt: squareRoot,
};

// Símbolos aceitos como apelidos das operações
const aliases = { '+': 'add', '-': 'subtract', x: 'multiply', '*': 'multiply', '/': 'divide', '%': 'modulo', '^': 'power' };

function calculate(op, a, b) {
  const name = aliases[op] || op;
  const fn = operations[name];
  if (!fn) throw new Error(`Operação inválida: "${op}". Use: add, subtract, multiply, divide, modulo, power, sqrt.`);
  if (!Number.isFinite(a) || (name !== 'sqrt' && !Number.isFinite(b))) throw new Error('Os operandos devem ser números válidos.');
  return fn(a, b);
}

function main(argv) {
  const [op, rawA, rawB] = argv;
  const unary = op === 'sqrt';
  if (!op || rawA === undefined || (!unary && rawB === undefined)) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b> | sqrt <n>');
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

module.exports = { calculate, addition, subtraction, multiplication, division, modulo, power, squareRoot };
