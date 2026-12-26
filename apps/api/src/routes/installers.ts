import { InstallerSchema } from '@modgarage/shared';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';
import type { Db } from '../db.js';

export const installerRoutes: FastifyPluginAsyncZod<{ db: Db }> = async (app, { db }) => {
  app.get(
    '/installers',
    {
      schema: {
        tags: ['installers'],
        summary: 'List installers, optionally in one city',
        querystring: z.object({ city: z.string().trim().min(1).optional() }),
        response: { 200: z.array(InstallerSchema) },
      },
    },
    (request) => {
      const { city } = request.query;
      return db.installer.findMany({
        where: city ? { city: { equals: city, mode: 'insensitive' } } : {},
        orderBy: { name: 'asc' },
      });
    },
  );
};
