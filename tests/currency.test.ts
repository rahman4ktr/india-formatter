import { describe, it, expect } from 'vitest';
import {
  formatINR,
  formatINRCompact,
  formatIndianNumber,
  toWordsINR,
  isValidPAN,
  isValidGSTIN,
  isValidIndianPhone,
} from '../src';

describe('india-formatter', () => {
  it('correctly formats INR with Indian commas', () => {
    expect(formatINR(1234567.89)).toBe('₹12,34,567.89');
    expect(formatINR(500, { showSymbol: false })).toBe('500.00');
  });

  it('converts numbers to Indian English words', () => {
    expect(toWordsINR(125000)).toBe('One Lakh Twenty Five Thousand Rupees Only');
    expect(toWordsINR(500.5)).toBe('Five Hundred Rupees and Fifty Paise Only');
  });

  it('validates PAN and GSTIN', () => {
    expect(isValidPAN('ABCDE1234F')).toBe(true);
    expect(isValidPAN('12345ABCDE')).toBe(false);
    expect(isValidGSTIN('27ABCDE1234F1Z5')).toBe(true);
  });

  it('validates Indian phone numbers', () => {
    expect(isValidIndianPhone('+91 9876543210')).toBe(true);
    expect(isValidIndianPhone('9876543210')).toBe(true);
    expect(isValidIndianPhone('1234567890')).toBe(false);
  });

  it('supports compact notation', () => {
    expect(formatINRCompact(1500000)).toBe('₹15 Lakh');
    expect(formatINRCompact(25000000)).toBe('₹2.5 Crore');
  });

  it('promotes compact units when the displayed value rounds to 100', () => {
    expect(formatINRCompact(99994)).toBe('₹99.99 K');
    expect(formatINRCompact(99999)).toBe('₹1 Lakh');
    expect(formatINRCompact(9999499)).toBe('₹99.99 Lakh');
    expect(formatINRCompact(9999999)).toBe('₹1 Crore');
    expect(formatINRCompact(-99999, false)).toBe('-1 Lakh');
  });

  it('uses the rounded totals for singular currency units', () => {
    expect(toWordsINR(1)).toBe('One Rupee Only');
    expect(toWordsINR(1.01)).toBe('One Rupee and One Paisa Only');
    expect(toWordsINR(0.01)).toBe('One Paisa Only');
    expect(toWordsINR(-1.009, { showOnly: false })).toBe('Minus One Rupee and One Paisa');
    expect(toWordsINR(1001)).toBe('One Thousand One Rupees Only');
  });

  it('groups the decimal digits rather than the exponent', () => {
    expect(formatIndianNumber(1e21)).toBe('1,00,00,00,00,00,00,00,00,00,000');
    expect(formatIndianNumber(1e-7)).toBe('0.0000001');
    expect(formatIndianNumber('-1.25e-8')).toBe('-0.0000000125');
    expect(formatIndianNumber(1e-7, 2)).toBe('0.00');
    expect(formatIndianNumber(1.25e21, 2)).toBe('1,25,00,00,00,00,00,00,00,00,000.00');
  });
});

