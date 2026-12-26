import { z } from 'zod';
import { FittedPartSchema, VariantDetailSchema } from './catalog.js';

export const CreateBuildSchema = z.object({
  variantId: z.string().min(1),
  /** At most one part per category; the API checks this. Empty means a stock bike. */
  partIds: z.array(z.string().min(1)).max(30),
});
export type CreateBuild = z.infer<typeof CreateBuildSchema>;

export const BuildSchema = z.object({
  id: z.string(),
  shareSlug: z.string(),
  createdAt: z.iso.datetime(),
  variant: VariantDetailSchema,
  parts: z.array(FittedPartSchema),
  totalPriceInr: z.number().int(),
});
export type Build = z.infer<typeof BuildSchema>;
