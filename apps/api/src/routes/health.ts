import { HealthResponseSchema } from '@modgarage/shared';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';

export const healthRoutes: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/health',
    { schema: { tags: ['system'], response: { 200: HealthResponseSchema } } },
    async () => ({
      status: 'ok' as const,
      service: 'modgarage-api',
      uptimeSeconds: Math.round(process.uptime()),
    }),
  );
};
