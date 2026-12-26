import { describe, expect, it } from 'vitest';
import { loadEnv } from '../src/env.js';

const DATABASE_URL = 'postgresql://user:pass@localhost:5433/db';

describe('loadEnv', () => {
  it('fills in development defaults, with the dashboard off', () => {
    expect(loadEnv({ DATABASE_URL })).toEqual({
      NODE_ENV: 'development',
      HOST: 'localhost',
      PORT: 4000,
      WEB_ORIGIN: 'http://localhost:3000',
      DATABASE_URL,
      DASHBOARD_ENABLED: false,
    });
  });

  it('reads the text "false" as false', () => {
    expect(loadEnv({ DATABASE_URL, DASHBOARD_ENABLED: 'false' }).DASHBOARD_ENABLED).toBe(false);
  });

  it('names every variable that is wrong', () => {
    expect(() => loadEnv({ PORT: 'abc' })).toThrow(/PORT[\s\S]*DATABASE_URL/);
  });
});
