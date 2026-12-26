import { randomBytes } from 'node:crypto';
import {
  BuildSchema,
  CreateBuildSchema,
  ErrorResponseSchema,
  type Build,
  type FittedPart,
} from '@modgarage/shared';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';
import type { Db } from '../db.js';
import { badRequest, notFound } from '../errors.js';
import type { Prisma } from '../generated/prisma/client.js';
import { findFittedParts } from '../parts.js';

const tags = ['builds'];
const PartIdsSchema = z.array(z.string());

const buildInclude = {
  variant: { include: { generation: { include: { model: { include: { make: true } } } } } },
} satisfies Prisma.BuildInclude;

type BuildRow = Prisma.BuildGetPayload<{ include: typeof buildInclude }>;

function toBuild(row: BuildRow, parts: FittedPart[]): Build {
  const { model } = row.variant.generation;
  return {
    id: row.id,
    shareSlug: row.shareSlug,
    createdAt: row.createdAt.toISOString(),
    variant: { ...row.variant, model, make: model.make },
    parts,
    totalPriceInr: parts.reduce((total, part) => total + part.priceInr, 0),
  };
}

/** Rejects parts that don't fit the bike, and two parts from the same category. */
function assertValidParts(partIds: string[], parts: FittedPart[]): void {
  const fittingIds = new Set(parts.map((part) => part.id));
  const misfits = partIds.filter((id) => !fittingIds.has(id));
  if (misfits.length > 0) throw badRequest(`These parts do not fit: ${misfits.join(', ')}`);

  const usedCategories = new Set<string>();
  for (const { category } of parts) {
    if (usedCategories.has(category.id)) {
      throw badRequest(`Choose only one part from ${category.name}`);
    }
    usedCategories.add(category.id);
  }
}

export const buildRoutes: FastifyPluginAsyncZod<{ db: Db }> = async (app, { db }) => {
  app.post(
    '/builds',
    {
      schema: {
        tags,
        summary: 'Save a build and get a share slug',
        body: CreateBuildSchema,
        response: { 201: BuildSchema, 400: ErrorResponseSchema, 404: ErrorResponseSchema },
      },
    },
    async (request, reply) => {
      const { variantId } = request.body;
      const partIds = [...new Set(request.body.partIds)];

      const variant = await db.variant.findUnique({
        where: { id: variantId },
        select: { id: true },
      });
      if (!variant) throw notFound('Variant');

      const parts = await findFittedParts(db, variantId, { id: { in: partIds } });
      assertValidParts(partIds, parts);

      const row = await db.build.create({
        data: { variantId, partIdsJson: partIds, shareSlug: randomBytes(6).toString('base64url') },
        include: buildInclude,
      });
      return reply.code(201).send(toBuild(row, parts));
    },
  );

  app.get(
    '/builds/:slug',
    {
      schema: {
        tags,
        summary: 'Get a saved build by its share slug, at current prices',
        params: z.object({ slug: z.string() }),
        response: { 200: BuildSchema, 404: ErrorResponseSchema },
      },
    },
    async (request) => {
      const row = await db.build.findUnique({
        where: { shareSlug: request.params.slug },
        include: buildInclude,
      });
      if (!row) throw notFound('Build');

      const partIds = PartIdsSchema.parse(row.partIdsJson);
      return toBuild(row, await findFittedParts(db, row.variantId, { id: { in: partIds } }));
    },
  );
};
