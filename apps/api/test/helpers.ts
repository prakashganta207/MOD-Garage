import { buildApp } from '../src/app.js';
import { createDb } from '../src/db.js';
import { loadEnv } from '../src/env.js';

/** Tests wipe this database, so its name must end in _test. */
export const TEST_DATABASE_URL =
  process.env.TEST_DATABASE_URL ?? 'postgresql://modgarage:modgarage@localhost:5433/modgarage_test';

if (!new URL(TEST_DATABASE_URL).pathname.endsWith('_test')) {
  throw new Error('Refusing to run: the name in TEST_DATABASE_URL must end in _test.');
}

export async function createTestApp(overrides: Record<string, string> = {}) {
  const env = loadEnv({ NODE_ENV: 'test', DATABASE_URL: TEST_DATABASE_URL, ...overrides });
  const db = createDb(env.DATABASE_URL);
  const app = await buildApp({ env, db });
  app.addHook('onClose', () => db.$disconnect());
  return app;
}
