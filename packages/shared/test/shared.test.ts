import { describe, expect, it } from 'vitest';
import { formatInr, HealthResponseSchema } from '../src/index.js';

describe('formatInr', () => {
  it.each([
    [0, '₹0'],
    [999, '₹999'],
    [4500, '₹4,500'],
    [125000, '₹1,25,000'],
    [12345678, '₹1,23,45,678'],
  ])('formats %i as %s', (rupees, expected) => {
    expect(formatInr(rupees)).toBe(expected);
  });
});

describe('HealthResponseSchema', () => {
  it('rejects an unknown status', () => {
    const result = HealthResponseSchema.safeParse({
      status: 'broken',
      service: 'x',
      uptimeSeconds: 1,
    });
    expect(result.success).toBe(false);
  });
});
