export interface FormatIndianNumberOptions {
  decimals?: number;
}

/**
 * Formats a number to standard Indian numbering format (Lakhs & Crores comma separation)
 * e.g., 1234567 -> "12,34,567"
 *       1234567.89 -> "12,34,567.89"
 */
export function formatIndianNumber(
  amount: number | string,
  options?: number | FormatIndianNumberOptions
): string {
  if (amount === null || amount === undefined || amount === '') return '';
  const num = typeof amount === 'string' ? Number(amount) : amount;
  if (isNaN(num)) return '';

  const isNegative = num < 0;
  const absAmount = Math.abs(num);

  const decimals =
    typeof options === 'number'
      ? options
      : options?.decimals !== undefined
      ? options.decimals
      : undefined;

  const str = decimals === undefined ? absAmount.toString() : absAmount.toFixed(decimals);
  const [integerPart, decimalPart] = expandExponent(str, decimals).split('.');

  const lastThree = integerPart.substring(Math.max(0, integerPart.length - 3));
  const remaining = integerPart.substring(0, Math.max(0, integerPart.length - 3));

  let formatted = remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  formatted = remaining.length > 0 ? `${formatted},${lastThree}` : lastThree;

  const result =
    decimalPart !== undefined && decimalPart.length > 0
      ? `${formatted}.${decimalPart}`
      : formatted;

  return `${isNegative ? '-' : ''}${result}`;
}

// Both toString and toFixed can produce scientific notation for large numbers.
function expandExponent(value: string, decimals?: number): string {
  if (!value.includes('e')) return value;

  const [mantissa, exponent] = value.split('e');
  const digits = mantissa.replace('.', '');
  const point = 1 + Number(exponent);
  if (point <= 0) return '0.' + '0'.repeat(-point) + digits;

  // Positive exponents here are at least 21, beyond the significant digits.
  return digits.padEnd(point, '0') + (decimals ? '.' + '0'.repeat(decimals) : '');
}

