const { add, subtract, multiply, divide, isEven } = require('../src/calculator');

describe('calculator', () => {
  test('add', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('subtract', () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test('multiply', () => {
    expect(multiply(4, 3)).toBe(12);
  });

  test('divide', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('divide by zero throws', () => {
    expect(() => divide(5, 0)).toThrow('Cannot divide by zero');
  });

  test.each([
    [2, true],
    [3, false],
    [0, true],
  ])('isEven(%i) is %s', (n, expected) => {
    expect(isEven(n)).toBe(expected);
  });
});