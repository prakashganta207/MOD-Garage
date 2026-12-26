import cors from '@fastify/cors';
import Fastify, { type FastifyInstance } from 'fastify';
import type { Env } from './env.js';
import { healthRoutes } from './routes/health.js';

/** Builds the server without listening, so tests can call routes with app.inject(). */
export async function buildApp(env: Env): Promise<FastifyInstance> {
  const app = Fastify({ logger: env.NODE_ENV !== 'test' });

  await app.register(cors, { origin: env.WEB_ORIGIN });
  await app.register(healthRoutes);

  return app;
}
