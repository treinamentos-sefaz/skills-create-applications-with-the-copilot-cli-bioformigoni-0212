const { calculate } = require('../calculator');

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

describe('entradas inválidas', () => {
  test('operação desconhecida', () => {
    expect(() => calculate('power', 2, 3)).toThrow('Operação inválida');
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
  test('operando não numérico', () => {
    expect(run('add', 'a', '2').status).toBe(1);
  });
});
