import { describe, it, expect } from 'vitest';
import { calcDiscountRate, type Tier } from '../src/discount';

describe('calcDiscountRate', () => {
  describe('tier rates', () => {
    it.each<[Tier, number]>([
      ['basic', 0],
      ['silver', 0.05],
      ['gold', 0.1],
    ])('returns base rate for %s tier', (tier, expected) => {
      expect(calcDiscountRate(tier, 100)).toBeCloseTo(expected, 10);
    });
  });

  describe('subtotal bonus', () => {
    it('does not add bonus when subtotal is exactly 2000 (boundary)', () => {
      expect(calcDiscountRate('basic', 2000)).toBeCloseTo(0, 10);
    });

    it('adds 0.05 when subtotal is just above 2000', () => {
      expect(calcDiscountRate('basic', 2000.01)).toBeCloseTo(0.05, 10);
    });

    it('adds bonus on top of tier rate', () => {
      expect(calcDiscountRate('silver', 5000)).toBeCloseTo(0.1, 10);
      expect(calcDiscountRate('gold', 5000)).toBeCloseTo(0.15, 10);
    });

    it('gives no bonus for zero or negative subtotal', () => {
      expect(calcDiscountRate('gold', 0)).toBeCloseTo(0.1, 10);
      expect(calcDiscountRate('gold', -500)).toBeCloseTo(0.1, 10);
    });
  });

  describe('promo', () => {
    it('defaults promo to 0', () => {
      expect(calcDiscountRate('silver', 100)).toBeCloseTo(
        calcDiscountRate('silver', 100, 0),
        10,
      );
    });

    it('adds promo to the rate', () => {
      expect(calcDiscountRate('silver', 100, 0.05)).toBeCloseTo(0.1, 10);
      expect(calcDiscountRate('basic', 3000, 0.1)).toBeCloseTo(0.15, 10);
    });

    it('throws INVALID_PROMO for negative promo', () => {
      expect(() => calcDiscountRate('basic', 100, -0.01)).toThrow('INVALID_PROMO');
    });

    it('throws for negative promo regardless of other args', () => {
      expect(() => calcDiscountRate('gold', 5000, -1)).toThrow('INVALID_PROMO');
    });
  });

  describe('cap at 0.25', () => {
    it('caps when total exceeds 0.25', () => {
      // 0.1 + 0.05 + 0.2 = 0.35
      expect(calcDiscountRate('gold', 5000, 0.2)).toBe(0.25);
    });

    it('returns exactly 0.25 when promo alone reaches the cap', () => {
      expect(calcDiscountRate('basic', 100, 0.25)).toBe(0.25);
    });

    it('caps very large promo', () => {
      expect(calcDiscountRate('basic', 100, 100)).toBe(0.25);
    });

    it('does not cap when total is below 0.25', () => {
      expect(calcDiscountRate('gold', 5000, 0.05)).toBeCloseTo(0.2, 10);
    });
  });
});
