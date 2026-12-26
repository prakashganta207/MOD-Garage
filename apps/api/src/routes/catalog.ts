import {
  AudioClipSchema,
  ErrorResponseSchema,
  FittedPartSchema,
  MakeSchema,
  ModelSchema,
  VariantSchema,
} from '@modgarage/shared';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';
import type { Db } from '../db.js';
import { notFound } from '../errors.js';
import { findFittedParts } from '../parts.js';

const tags = ['catalog'];
const IdParams = z.object({ id: z.string() });

export const catalogRoutes: FastifyPluginAsyncZod<{ db: Db }> = async (app, { db }) => {
  async function assertVariantExists(id: string): Promise<void> {
    const variant = await db.variant.findUnique({ where: { id }, select: { id: true } });
    if (!variant) throw notFound('Variant');
  }

  app.get(
    '/makes',
    { schema: { tags, summary: 'List makes', response: { 200: z.array(MakeSchema) } } },
    () => db.make.findMany({ orderBy: { name: 'asc' } }),
  );

  app.get(
    '/makes/:slug/models',
    {
      schema: {
        tags,
        summary: 'List the models of a make',
        params: z.object({ slug: z.string() }),
        response: { 200: z.array(ModelSchema), 404: ErrorResponseSchema },
      },
    },
    async (request) => {
      const make = await db.make.findUnique({
        where: { slug: request.params.slug },
        include: { models: { orderBy: { name: 'asc' } } },
      });
      if (!make) throw notFound('Make');
      return make.models;
    },
  );

  app.get(
    '/models/:id/variants',
    {
      schema: {
        tags,
        summary: 'List the variants of a model, newest generation first',
        params: IdParams,
        response: { 200: z.array(VariantSchema), 404: ErrorResponseSchema },
      },
    },
    async (request) => {
      const { id } = request.params;
      const model = await db.model.findUnique({ where: { id }, select: { id: true } });
      if (!model) throw notFound('Model');
      return db.variant.findMany({
        where: { generation: { modelId: id } },
        include: { generation: true },
        orderBy: [{ generation: { yearFrom: 'desc' } }, { name: 'asc' }],
      });
    },
  );

  app.get(
    '/variants/:id/parts',
    {
      schema: {
        tags,
        summary: 'List the parts that fit a variant',
        params: IdParams,
        querystring: z.object({
          category: z.string().min(1).optional().describe('Category slug, e.g. silencers'),
        }),
        response: { 200: z.array(FittedPartSchema), 404: ErrorResponseSchema },
      },
    },
    async (request) => {
      await assertVariantExists(request.params.id);
      const { category } = request.query;
      return findFittedParts(
        db,
        request.params.id,
        category ? { category: { slug: category } } : {},
      );
    },
  );

  app.get(
    '/variants/:id/audio',
    {
      schema: {
        tags,
        summary: 'List exhaust sound clips for a variant',
        params: IdParams,
        response: { 200: z.array(AudioClipSchema), 404: ErrorResponseSchema },
      },
    },
    async (request) => {
      await assertVariantExists(request.params.id);
      return db.audioClip.findMany({
        where: { variantId: request.params.id },
        orderBy: [{ clipType: 'asc' }, { rpm: 'asc' }],
      });
    },
  );
};
