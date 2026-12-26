import { BuildSchema } from '@modgarage/shared';
import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createTestApp } from './helpers.js';

let app: FastifyInstance;

beforeAll(async () => {
  app = await createTestApp();
});

afterAll(() => app.close());

const save = (payload: object) => app.inject({ method: 'POST', url: '/builds', payload });

describe('builds', () => {
  it('saves a build and returns the same one by its slug', async () => {
    const response = await save({
      variantId: 'classic-350-dark',
      partIds: ['silencer-shorty', 'seat-tourer-gel', 'silencer-shorty'],
    });
    expect(response.statusCode).toBe(201);

    const build = BuildSchema.parse(response.json());
    expect(build.totalPriceInr).toBe(4500 + 3800);
    expect(build.parts).toHaveLength(2);
    expect(build.variant.make.name).toBe('Royal Enfield');
    expect(build.shareSlug).toMatch(/^[\w-]{8}$/);

    const loaded = await app.inject(`/builds/${build.shareSlug}`);
    expect(loaded.json()).toEqual(response.json());
  });

  it('saves a stock bike', async () => {
    const response = await save({ variantId: 'himalayan-450-pass', partIds: [] });
    expect(response.statusCode).toBe(201);
    expect(response.json().totalPriceInr).toBe(0);
  });

  it.each([
    ['a part for another bike', ['silencer-titan-adv'], /do not fit: silencer-titan-adv/],
    ['a part that does not exist', ['nope'], /do not fit: nope/],
    ['two parts in a category', ['silencer-shorty', 'silencer-megaphone'], /only one part/],
  ])('rejects %s', async (_case, partIds, message) => {
    const response = await save({ variantId: 'classic-350-dark', partIds });
    expect(response.statusCode).toBe(400);
    expect(response.json().message).toMatch(message);
  });

  it('rejects a malformed body, an unknown bike and an unknown slug', async () => {
    expect((await save({ variantId: 'classic-350-dark' })).statusCode).toBe(400);
    expect((await save({ variantId: 'nope', partIds: [] })).statusCode).toBe(404);
    expect((await app.inject('/builds/nope')).statusCode).toBe(404);
  });
});
