import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { seedDatabase } from '../prisma/seed/index.js';
import { createDb } from '../src/db.js';
import { TEST_DATABASE_URL } from './helpers.js';

const apiRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const prismaRoot = dirname(createRequire(import.meta.url).resolve('prisma/package.json'));

/** Once per test run: apply migrations to the test database, empty it and seed it. */
export default async function setup(): Promise<void> {
  try {
    execFileSync(process.execPath, [join(prismaRoot, 'build/index.js'), 'migrate', 'deploy'], {
      cwd: apiRoot,
      env: { ...process.env, DATABASE_URL: TEST_DATABASE_URL },
      stdio: 'pipe',
    });
  } catch (error) {
    const output = (error as { stderr?: Buffer }).stderr?.toString() ?? String(error);
    throw new Error(
      `Could not prepare the test database. Is Postgres running? Try "pnpm db:up".\n${output}`,
      { cause: error },
    );
  }

  const db = createDb(TEST_DATABASE_URL);
  try {
    // CASCADE also empties every table that points at these.
    await db.$executeRaw`TRUNCATE "Make", "Category", "Brand", "Vendor", "Installer" CASCADE`;
    await seedDatabase(db);
  } finally {
    await db.$disconnect();
  }
}
