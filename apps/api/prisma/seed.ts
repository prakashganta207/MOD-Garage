import { createDb } from '../src/db.js';
import { seedDatabase } from './seed/index.js';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL is not set. Copy apps/api/.env.example to apps/api/.env.');

const db = createDb(url);
try {
  await seedDatabase(db);
  console.log(`Seeded ${await db.variant.count()} variants and ${await db.part.count()} parts.`);
} finally {
  await db.$disconnect();
}
