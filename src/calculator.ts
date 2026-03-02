export function add(left: number, right: number): number {
  const sum = left + right;
  return Object.is(sum, -0) ? 0 : sum;
}

export function divide(left: number, right: number): number {
  if (right === 0) {
    throw new Error('Division by zero');
  }
  const quotient = left / right;
  return Object.is(quotient, -0) ? 0 : quotient;
}
