import { formatCurrency, formatDate, truncate, calculateCartTotal } from '../utils';

describe('utils', () => {
  describe('formatCurrency', () => {
    it('formats currency correctly', () => {
      expect(formatCurrency(100)).toBe('$100.00');
      expect(formatCurrency(99.99)).toBe('$99.99');
      expect(formatCurrency(1000)).toBe('$1,000.00');
    });
  });

  describe('formatDate', () => {
    it('formats date correctly', () => {
      const date = new Date('2024-01-15');
      const formatted = formatDate(date);
      expect(formatted).toContain('January');
      expect(formatted).toContain('15');
      expect(formatted).toContain('2024');
    });
  });

  describe('truncate', () => {
    it('truncates long strings', () => {
      const text = 'This is a very long string that needs to be truncated';
      expect(truncate(text, 20)).toBe('This is a very long ...');
    });

    it('does not truncate short strings', () => {
      const text = 'Short text';
      expect(truncate(text, 20)).toBe('Short text');
    });
  });

  describe('calculateCartTotal', () => {
    it('calculates total correctly', () => {
      const items = [
        { price: 100, quantity: 2 },
        { price: 50, quantity: 3 },
      ];
      expect(calculateCartTotal(items)).toBe(350);
    });

    it('returns 0 for empty cart', () => {
      expect(calculateCartTotal([])).toBe(0);
    });
  });
});
