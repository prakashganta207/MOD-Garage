import type { z } from 'zod';
import { env } from './env';

/** GETs a path from the API and checks the response against a shared Zod schema. */
export async function apiGet<Schema extends z.ZodType>(
  path: string,
  schema: Schema,
  signal?: AbortSignal,
): Promise<z.infer<Schema>> {
  const response = await fetch(new URL(path, env.NEXT_PUBLIC_API_URL), { signal });
  if (!response.ok) {
    throw new Error(`GET ${path} failed with status ${response.status}`);
  }
  return schema.parse(await response.json());
}
