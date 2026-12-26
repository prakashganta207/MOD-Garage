import { FittedPartSchema, MakeSchema, ModelSchema, VariantSchema } from '@modgarage/shared';
import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { categories } from '../prisma/seed/parts.js';
import { variants } from '../prisma/seed/bikes.js';
import { createTestApp } from './helpers.js';

let app: FastifyInstance;

beforeAll(async () => {
  app = await createTestApp();
});

afterAll(() => app.close());

async function getParts(variantId: string, query = '') {
  const response = await app.inject(`/variants/${variantId}/parts${query}`);
  expect(response.statusCode).toBe(200);
  return z.array(FittedPartSchema).parse(response.json());
}

describe('picking a bike', () => {
  it('goes from make to model to variant', async () => {
    const makes = z.array(MakeSchema).parse((await app.inject('/makes')).json());
    expect(makes.map((make) => make.name)).toEqual(['Royal Enfield']);

    const models = z
      .array(ModelSchema)
      .parse((await app.inject(`/makes/${makes[0]?.slug}/models`)).json());
    expect(models.map((model) => model.name)).toEqual([
      'Classic 350',
      'Himalayan 450',
      'Hunter 350',
    ]);

    const hunters = z
      .array(VariantSchema)
      .parse((await app.inject('/models/re-hunter-350/variants')).json());
    expect(hunters.map((v) => [v.name, v.stockWeightKg, v.generation.yearFrom])).toEqual([
      ['Metro', 181, 2022],
      ['Retro', 177, 2022],
    ]);
  });

  it.each([
    ['/makes/nope/models', 'Make not found'],
    ['/models/nope/variants', 'Model not found'],
    ['/variants/nope/parts', 'Variant not found'],
    ['/variants/nope/audio', 'Variant not found'],
  ])('returns 404 for %s', async (url, message) => {
    const response = await app.inject(url);
    expect(response.statusCode).toBe(404);
    expect(response.json()).toMatchObject({ statusCode: 404, message });
  });
});

describe('GET /variants/:id/parts', () => {
  it.each(variants.map((variant) => variant.id))(
    'offers 3 or 4 parts in every category for %s',
    async (variantId) => {
      const parts = await getParts(variantId);
      for (const { slug } of categories) {
        const count = parts.filter((part) => part.category.slug === slug).length;
        expect([3, 4], `${slug}: ${count}`).toContain(count);
      }
    },
  );

  it('filters by category and leaves out parts for other bikes', async () => {
    const parts = await getParts('classic-350-halcyon', '?category=silencers');
    expect(parts.map((part) => part.id)).toEqual([
      'silencer-shorty',
      'silencer-peashooter',
      'silencer-megaphone',
    ]);
  });

  it('gives different fitment for two variants of the same model', async () => {
    const fitOf = async (variantId: string) =>
      (await getParts(variantId, '?category=wheels')).find((p) => p.id === 'wheel-black-spoke')
        ?.fitment.fitType;

    expect(await fitOf('hunter-350-retro')).toBe('DIRECT');
    expect(await fitOf('hunter-350-metro')).toBe('NEEDS_MOD');
  });

  it('gives mirrors one asset per side and paint none', async () => {
    const parts = await getParts('himalayan-450-base');
    const nodesOf = (id: string) =>
      parts.find((part) => part.id === id)?.assets.map((asset) => asset.mountNode);

    expect(nodesOf('mirror-round')).toEqual(['mirror_L', 'mirror_R']);
    expect(nodesOf('paint-copper')).toEqual([]);
  });

  it('returns an empty list for an unknown category', async () => {
    expect(await getParts('hunter-350-metro', '?category=nope')).toEqual([]);
  });
});

it('returns no audio clips until recordings exist', async () => {
  const response = await app.inject('/variants/classic-350-dark/audio');
  expect(response.json()).toEqual([]);
});
