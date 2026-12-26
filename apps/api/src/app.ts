import cors from '@fastify/cors';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import Fastify, { type FastifyInstance } from 'fastify';
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod';
import type { Db } from './db.js';
import type { Env } from './env.js';
import { buildRoutes } from './routes/builds.js';
import { catalogRoutes } from './routes/catalog.js';
import { healthRoutes } from './routes/health.js';
import { installerRoutes } from './routes/installers.js';
import { leadAdminRoutes, leadRoutes } from './routes/leads.js';

/** Builds the server without listening, so tests can call routes with app.inject(). */
export async function buildApp({ env, db }: { env: Env; db: Db }): Promise<FastifyInstance> {
  const app = Fastify({ logger: env.NODE_ENV !== 'test' });

  // Routes describe their input and output with Zod. These two apply those schemas.
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(cors, { origin: env.WEB_ORIGIN, methods: ['GET', 'POST', 'PATCH'] });

  // Must come before the routes, which it reads to generate the docs page.
  await app.register(swagger, {
    openapi: { info: { title: 'ModGarage API', version: '0.1.0' } },
    transform: jsonSchemaTransform,
  });
  await app.register(swaggerUi, { routePrefix: '/docs' });

  await app.register(healthRoutes);
  await app.register(catalogRoutes, { db });
  await app.register(buildRoutes, { db });
  await app.register(installerRoutes, { db });
  await app.register(leadRoutes, { db });

  // These expose customers' names and phone numbers. There is no login yet, so
  // unless the flag is on they do not exist at all.
  if (env.DASHBOARD_ENABLED) await app.register(leadAdminRoutes, { db });

  return app;
}
