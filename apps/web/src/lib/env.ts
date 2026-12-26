import { z } from 'zod';

const EnvSchema = z.object({
  NEXT_PUBLIC_API_URL: z.url().default('http://localhost:4000'),
});

// Next.js swaps in NEXT_PUBLIC_ values at build time, but only where the full
// name is written out. Passing process.env as a whole would be empty in the browser.
export const env = EnvSchema.parse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});
