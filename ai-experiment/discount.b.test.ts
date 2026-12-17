import { describe, it, expect } from 'vitest';
import { calcDiscountRate, type Tier } from '../src/discount';

describe('calcDiscountRate', () => {
  describe('базова ставка за рівнем', () => {
    it.each<[Tier, number]>([
      ['basic', 0],
      ['silver', 0.05],
      ['gold', 0.1],
    ])('%s без бонусів повертає %d', (tier, expected) => {
      expect(calcDiscountRate(tier, 100)).toBeCloseTo(expected, 10);
    });

    it('subtotal = 0 не додає бонусу', () => {
      expect(calcDiscountRate('basic', 0)).toBe(0);
    });
  });

  describe('бонус за subtotal (поріг 2000 включно)', () => {
    it('1999.99 – бонусу немає', () => {
      expect(calcDiscountRate('basic', 1999.99)).toBeCloseTo(0, 10);
    });

    // Специфікація: "від 2000 включно". Поточна реалізація використовує
    // `> 2000`, тому цей тест виявляє розбіжність (очікується падіння).
    it('рівно 2000 – бонус +0.05 застосовується', () => {
      expect(calcDiscountRate('basic', 2000)).toBeCloseTo(0.05, 10);
    });

    it('2000.01 – бонус +0.05 застосовується', () => {
      expect(calcDiscountRate('basic', 2000.01)).toBeCloseTo(0.05, 10);
    });

    it('бонус сумується з рівнем', () => {
      expect(calcDiscountRate('silver', 5000)).toBeCloseTo(0.1, 10);
      expect(calcDiscountRate('gold', 5000)).toBeCloseTo(0.15, 10);
    });
  });

  describe('promo', () => {
    it('promo за замовчуванням дорівнює 0', () => {
      expect(calcDiscountRate('silver', 100)).toBeCloseTo(0.05, 10);
      expect(calcDiscountRate('silver', 100, 0)).toBeCloseTo(0.05, 10);
    });

    it('promo додається до ставки', () => {
      expect(calcDiscountRate('basic', 100, 0.03)).toBeCloseTo(0.03, 10);
      expect(calcDiscountRate('gold', 5000, 0.05)).toBeCloseTo(0.2, 10);
    });

    it('від’ємний promo кидає INVALID_PROMO', () => {
      expect(() => calcDiscountRate('basic', 100, -0.01)).toThrow('INVALID_PROMO');
      expect(() => calcDiscountRate('gold', 5000, -1)).toThrow('INVALID_PROMO');
    });
  });

  describe('обмеження 0.25', () => {
    it('результат не перевищує 0.25', () => {
      expect(calcDiscountRate('gold', 5000, 0.5)).toBe(0.25);
      expect(calcDiscountRate('basic', 100, 10)).toBe(0.25);
    });

    it('рівно 0.25 залишається 0.25', () => {
      expect(calcDiscountRate('gold', 5000, 0.1)).toBeCloseTo(0.25, 10);
      expect(calcDiscountRate('basic', 100, 0.25)).toBeCloseTo(0.25, 10);
    });

    it('трохи нижче межі не обрізається', () => {
      expect(calcDiscountRate('gold', 5000, 0.09)).toBeCloseTo(0.24, 10);
    });
  });
});
