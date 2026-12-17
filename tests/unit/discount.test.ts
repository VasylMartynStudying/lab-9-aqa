import { describe, it, expect } from 'vitest';
import { calcDiscountRate, type Tier } from '../../src/discount';

describe('calcDiscountRate', () => {
  describe('базові ставки за tier', () => {
    it('T1: basic -> 0', () => {
      expect(calcDiscountRate('basic', 100)).toBe(0);
    });
    it('T2: silver -> 0.05', () => {
      expect(calcDiscountRate('silver', 100)).toBe(0.05);
    });
    it('T3: gold -> 0.1', () => {
      expect(calcDiscountRate('gold', 100)).toBe(0.1);
    });
    it('T19: явний promo = 0 не змінює результат', () => {
      expect(calcDiscountRate('gold', 100, 0)).toBe(0.1);
    });
    it('T23: subtotal = 0', () => {
      expect(calcDiscountRate('silver', 0, 0)).toBe(0.05);
    });
  });

  describe('межі subtotal (1999 / 2000 / 2001)', () => {
    it('T4: 1999 -> без бонусу (basic)', () => {
      expect(calcDiscountRate('basic', 1999, 0)).toBe(0);
    });
    it('T5: 1999 -> без бонусу (silver)', () => {
      expect(calcDiscountRate('silver', 1999, 0)).toBe(0.05);
    });
    it('T6: 2000 включно -> бонус +0.05 (за специфікацією)', () => {
      expect(calcDiscountRate('basic', 2000, 0)).toBeCloseTo(0.05, 10);
    });
    it('T7: 2001 -> бонус +0.05', () => {
      expect(calcDiscountRate('basic', 2001, 0)).toBeCloseTo(0.05, 10);
    });
    it('T8: 2001 + silver -> 0.1', () => {
      expect(calcDiscountRate('silver', 2001, 0)).toBeCloseTo(0.1, 10);
    });
    it('T9: 2001 + gold -> 0.15', () => {
      expect(calcDiscountRate('gold', 2001, 0)).toBeCloseTo(0.15, 10);
    });
  });

  describe('promo додається', () => {
    it('T10: basic + promo 0.1', () => {
      expect(calcDiscountRate('basic', 100, 0.1)).toBeCloseTo(0.1, 10);
    });
    it('T11: silver + promo 0.1', () => {
      expect(calcDiscountRate('silver', 100, 0.1)).toBeCloseTo(0.15, 10);
    });
    it('T12: gold + subtotal 2000 + promo 0.05 -> 0.2', () => {
      expect(calcDiscountRate('gold', 2000, 0.05)).toBeCloseTo(0.2, 10);
    });
  });

  describe('кап 0.25 (межі 0.24 / 0.25 / 0.30)', () => {
    it('T13: promo 0.24 -> 0.24', () => {
      expect(calcDiscountRate('basic', 100, 0.24)).toBeCloseTo(0.24, 10);
    });
    it('T14: promo 0.25 -> 0.25', () => {
      expect(calcDiscountRate('basic', 100, 0.25)).toBe(0.25);
    });
    it('T15: promo 0.30 -> обрізається до 0.25', () => {
      expect(calcDiscountRate('basic', 100, 0.3)).toBe(0.25);
    });
    it('T16: gold + бонус + promo 0.10 -> 0.25', () => {
      expect(calcDiscountRate('gold', 2001, 0.1)).toBe(0.25);
    });
    it('T17: gold + бонус + promo 0.24 -> обрізається до 0.25', () => {
      expect(calcDiscountRate('gold', 2001, 0.24)).toBe(0.25);
    });
    it('T18: silver + бонус + promo 0.14 -> 0.24 (нижче капу)', () => {
      expect(calcDiscountRate('silver', 2001, 0.14)).toBeCloseTo(0.24, 10);
    });
    it.each<[Tier, number, number]>([
      ['basic', 100, 10],
      ['silver', 5000, 1],
      ['gold', 5000, 100],
    ])('результат ніколи не перевищує 0.25 (%s, %d, %d)', (tier, subtotal, promo) => {
      expect(calcDiscountRate(tier, subtotal, promo)).toBeLessThanOrEqual(0.25);
    });
  });

  describe('некоректний promo', () => {
    it('T20: від’ємний promo -> INVALID_PROMO', () => {
      expect(() => calcDiscountRate('basic', 100, -0.01)).toThrow('INVALID_PROMO');
    });
    it('T21: від’ємний promo при великому subtotal -> INVALID_PROMO', () => {
      expect(() => calcDiscountRate('gold', 5000, -1)).toThrow('INVALID_PROMO');
    });
    it('T22: -0 не є від’ємним, винятку немає', () => {
      expect(() => calcDiscountRate('basic', 100, -0)).not.toThrow();
      expect(calcDiscountRate('basic', 100, -0)).toBe(0);
    });
  });
});
