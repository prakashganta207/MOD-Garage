import { existsSync } from 'node:fs';
import { defineConfig } from 'prisma/config';

// Prisma 7 does not read .env by itself. Variables that are already set win.
if (existsSync('.env')) process.loadEnvFile('.env');

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations', seed: 'tsx prisma/seed.ts' },
  // "prisma generate" runs during install, before any .env exists, so allow it to be empty.
  datasource: { url: process.env.DATABASE_URL ?? '' },
});
