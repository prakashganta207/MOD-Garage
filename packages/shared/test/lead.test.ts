import { describe, expect, it } from 'vitest';
import { IndianMobileSchema } from '../src/index.js';

describe('IndianMobileSchema', () => {
  it.each(['9876543210', '98765 43210', '+91 98765-43210', '919876543210', '09876543210'])(
    'normalises %s',
    (input) => {
      expect(IndianMobileSchema.parse(input)).toBe('+919876543210');
    },
  );

  it.each(['', '12345', '1234567890', '98765432101', '+1 9876543210', 'call me'])(
    'rejects "%s"',
    (input) => {
      expect(IndianMobileSchema.safeParse(input).success).toBe(false);
    },
  );
});
