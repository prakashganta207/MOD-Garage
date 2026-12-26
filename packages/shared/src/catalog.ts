import { z } from 'zod';

export const MakeSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
});
export type Make = z.infer<typeof MakeSchema>;

export const ModelSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  segment: z.string(),
});
export type Model = z.infer<typeof ModelSchema>;

export const GenerationSchema = z.object({
  id: z.string(),
  yearFrom: z.number().int(),
  /** Null means still on sale. */
  yearTo: z.number().int().nullable(),
  platformCode: z.string().nullable(),
});
export type Generation = z.infer<typeof GenerationSchema>;

export const VariantSchema = z.object({
  id: z.string(),
  name: z.string(),
  engineCc: z.number().int(),
  stockHp: z.number(),
  stockTorqueNm: z.number(),
  stockWeightKg: z.number(),
  /** Null means draw the placeholder bike. */
  baseModelGlbUrl: z.string().nullable(),
  generation: GenerationSchema,
});
export type Variant = z.infer<typeof VariantSchema>;

export const VariantDetailSchema = VariantSchema.extend({
  model: ModelSchema,
  make: MakeSchema,
});
export type VariantDetail = z.infer<typeof VariantDetailSchema>;

export const CategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  /** Null for paint, which recolours the bike and attaches nowhere. */
  mountNode: z.string().nullable(),
  sortOrder: z.number().int(),
});
export type Category = z.infer<typeof CategorySchema>;

export const BrandSchema = z.object({ id: z.string(), name: z.string() });
export type Brand = z.infer<typeof BrandSchema>;

const Vector3Schema = z.array(z.number()).length(3);

/** Offset from a mount node. Units are metres; rotation is in radians. */
export const TransformSchema = z.object({
  position: Vector3Schema,
  rotation: Vector3Schema,
  scale: Vector3Schema,
});
export type Transform = z.infer<typeof TransformSchema>;

export const Asset3DSchema = z.object({
  id: z.string(),
  /** Null means draw a placeholder shape. */
  glbUrl: z.string().nullable(),
  mountNode: z.string(),
  transform: TransformSchema,
  fileSizeBytes: z.number().int().nullable(),
});
export type Asset3D = z.infer<typeof Asset3DSchema>;

export const PartFinishSchema = z.enum(['GLOSS', 'SATIN', 'MATTE', 'METALLIC']);
export type PartFinish = z.infer<typeof PartFinishSchema>;

export const FitTypeSchema = z.enum(['DIRECT', 'NEEDS_BRACKET', 'NEEDS_MOD']);
export type FitType = z.infer<typeof FitTypeSchema>;

/** A part together with how it fits one specific variant. */
export const FittedPartSchema = z.object({
  id: z.string(),
  sku: z.string(),
  name: z.string(),
  description: z.string(),
  priceInr: z.number().int(),
  weightKg: z.number(),
  claimedHpGain: z.number(),
  claimedTorqueGainNm: z.number(),
  imageUrl: z.string().nullable(),
  colorHex: z.string().nullable(),
  finish: PartFinishSchema.nullable(),
  brand: BrandSchema,
  category: CategorySchema,
  assets: z.array(Asset3DSchema),
  fitment: z.object({ fitType: FitTypeSchema, notes: z.string().nullable() }),
});
export type FittedPart = z.infer<typeof FittedPartSchema>;

export const AudioClipTypeSchema = z.enum(['IDLE', 'REV', 'PASSBY', 'RPM_LOOP']);
export type AudioClipType = z.infer<typeof AudioClipTypeSchema>;

export const AudioClipSchema = z.object({
  id: z.string(),
  /** Null means the stock exhaust. */
  partId: z.string().nullable(),
  clipType: AudioClipTypeSchema,
  rpm: z.number().int().nullable(),
  url: z.string(),
  loudnessLufs: z.number().nullable(),
});
export type AudioClip = z.infer<typeof AudioClipSchema>;
