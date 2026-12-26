import { describe, expect, it } from 'vitest';
import { loadEnv } from '../src/env.js';

describe('loadEnv', () => {
  it('fills in development defaults', () => {
    expect(loadEnv({})).toEqual({
      NODE_ENV: 'development',
      HOST: 'localhost',
      PORT: 4000,
      WEB_ORIGIN: 'http://localhost:3000',
    });
  });

  it('names the variable that is wrong', () => {
    expect(() => loadEnv({ PORT: 'abc' })).toThrow(/PORT/);
  });
});
