// Гроші обчислюються в цілих центах, щоб уникнути похибок дробових чисел.
export const TAX_RATE_PERCENT = 8;

export interface OrderLine {
  name: string;
  cents: number;
}

export function toCents(text: string): number {
  return Math.round(Number(text.replace('$', '')) * 100);
}

export function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

/** Очікувані підсумки замовлення, обчислені незалежно від сторінки огляду. */
export function expectedTotals(lines: readonly OrderLine[]) {
  const itemTotal = lines.reduce((sum, line) => sum + line.cents, 0);
  const tax = Math.round((itemTotal * TAX_RATE_PERCENT) / 100);
  return { itemTotal, tax, total: itemTotal + tax };
}
