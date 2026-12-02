const { calculate, modulo, power, squareRoot } = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(calculate('add', 2, 3)).toBe(5));
  test('negativos', () => expect(calculate('add', -2, -3)).toBe(-5));
  test('com zero', () => expect(calculate('add', 7, 0)).toBe(7));
  test('decimais', () => expect(calculate('add', 0.5, 0.25)).toBeCloseTo(0.75));
  test('símbolo +', () => expect(calculate('+', 2, 3)).toBe(5));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(calculate('subtract', 10, 4)).toBe(6));
  test('resultado negativo', () => expect(calculate('subtract', 4, 10)).toBe(-6));
  test('com zero', () => expect(calculate('subtract', 5, 0)).toBe(5));
  test('símbolo -', () => expect(calculate('-', 10, 4)).toBe(6));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(calculate('multiply', 45, 2)).toBe(90));
  test('por zero', () => expect(calculate('multiply', 9, 0)).toBe(0));
  test('sinais diferentes', () => expect(calculate('multiply', -3, 4)).toBe(-12));
  test('decimais', () => expect(calculate('multiply', 1.5, 2)).toBe(3));
  test('símbolos * e x', () => {
    expect(calculate('*', 45, 2)).toBe(90);
    expect(calculate('x', 45, 2)).toBe(90);
  });
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(calculate('divide', 20, 5)).toBe(4));
  test('resultado decimal', () => expect(calculate('divide', 1, 4)).toBe(0.25));
  test('zero dividido por número', () => expect(calculate('divide', 0, 5)).toBe(0));
  test('negativos', () => expect(calculate('divide', -10, 2)).toBe(-5));
  test('símbolo /', () => expect(calculate('/', 20, 5)).toBe(4));
  test('divisão por zero lança erro', () => {
    expect(() => calculate('divide', 10, 0)).toThrow('Divisão por zero');
  });
});

describe('modulo', () => {
  test('10 % 3 = 1', () => expect(modulo(10, 3)).toBe(1));
  test('divisível', () => expect(modulo(9, 3)).toBe(0));
  test('módulo por zero lança erro', () => expect(() => modulo(5, 0)).toThrow('Módulo por zero'));
  test('5 % 2 = 1 (exemplo da imagem)', () => expect(modulo(5, 2)).toBe(1));
  test('dividendo menor que divisor', () => expect(modulo(2, 5)).toBe(2));
  test('dividendo negativo mantém o sinal', () => expect(modulo(-5, 2)).toBe(-1));
  test('decimais', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('via calculate', () => expect(calculate('%', 10, 3)).toBe(1));
  test('via calculate com nome', () => expect(calculate('modulo', 5, 2)).toBe(1));
});

describe('power', () => {
  test('2^3 = 8', () => expect(power(2, 3)).toBe(8));
  test('expoente zero', () => expect(power(5, 0)).toBe(1));
  test('expoente negativo', () => expect(power(2, -1)).toBe(0.5));
  test('2 ^ 3 = 8 (exemplo da imagem)', () => expect(power(2, 3)).toBe(8));
  test('base negativa com expoente ímpar', () => expect(power(-2, 3)).toBe(-8));
  test('base negativa com expoente par', () => expect(power(-2, 2)).toBe(4));
  test('expoente fracionário', () => expect(power(9, 0.5)).toBe(3));
  test('zero elevado a zero', () => expect(power(0, 0)).toBe(1));
  test('via calculate', () => expect(calculate('^', 2, 3)).toBe(8));
  test('via calculate com nome', () => expect(calculate('power', 2, 3)).toBe(8));
});

describe('squareRoot', () => {
  test('raiz de 16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('raiz de 0', () => expect(squareRoot(0)).toBe(0));
  test('negativo lança erro', () => expect(() => squareRoot(-1)).toThrow('negativo'));
  test('√16 = 4 (exemplo da imagem)', () => expect(squareRoot(16)).toBe(4));
  test('número não quadrado perfeito', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('decimal', () => expect(squareRoot(0.25)).toBe(0.5));
  test('negativo pequeno lança erro', () => expect(() => squareRoot(-0.0001)).toThrow('negativo'));
  test('via calculate com um operando', () => expect(calculate('sqrt', 16)).toBe(4));
  test('sqrt negativo via calculate lança erro', () => {
    expect(() => calculate('sqrt', -9)).toThrow('negativo');
  });
  test('sqrt com operando inválido lança erro', () => {
    expect(() => calculate('sqrt', NaN)).toThrow('números válidos');
  });
});

describe('entradas inválidas', () => {
  test('operação desconhecida', () => {
    expect(() => calculate('foo', 2, 3)).toThrow('Operação inválida');
  });
  test('operando NaN', () => {
    expect(() => calculate('add', NaN, 3)).toThrow('números válidos');
  });
  test('operando Infinity', () => {
    expect(() => calculate('add', Infinity, 3)).toThrow('números válidos');
  });
});

describe('CLI', () => {
  const { spawnSync } = require('child_process');
  const path = require('path');
  const run = (...args) =>
    spawnSync('node', [path.join(__dirname, '..', 'calculator.js'), ...args], { encoding: 'utf8' });

  test('imprime o resultado', () => {
    const r = run('add', '2', '3');
    expect(r.stdout.trim()).toBe('5');
    expect(r.status).toBe(0);
  });
  test('divisão por zero retorna erro', () => {
    const r = run('divide', '1', '0');
    expect(r.stderr).toContain('Divisão por zero');
    expect(r.status).toBe(1);
  });
  test('argumentos ausentes mostram uso', () => {
    const r = run('add', '2');
    expect(r.stderr).toContain('Uso:');
    expect(r.status).toBe(1);
  });
  test('modulo e power pela CLI', () => {
    expect(run('modulo', '5', '2').stdout.trim()).toBe('1');
    expect(run('power', '2', '3').stdout.trim()).toBe('8');
    expect(run('%', '5', '2').stdout.trim()).toBe('1');
  });
  test('modulo por zero pela CLI retorna erro', () => {
    const r = run('modulo', '5', '0');
    expect(r.stderr).toContain('Módulo por zero');
    expect(r.status).toBe(1);
  });
  test('sqrt negativo pela CLI mostra mensagem', () => {
    expect(run('sqrt', '-4').stderr).toContain('negativo');
  });
  test('sqrt pela CLI', () => {
    expect(run('sqrt', '16').stdout.trim()).toBe('4');
    expect(run('sqrt', '-4').status).toBe(1);
  });
  test('operando não numérico', () => {
    expect(run('add', 'a', '2').status).toBe(1);
  });
});
