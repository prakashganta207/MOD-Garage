import { HealthResponseSchema } from '@modgarage/shared';
import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';
import { loadEnv } from '../src/env.js';

const WEB_ORIGIN = 'http://localhost:3000';
let app: FastifyInstance;

beforeAll(async () => {
  app = await buildApp(loadEnv({ NODE_ENV: 'test', WEB_ORIGIN }));
});

afterAll(async () => {
  await app.close();
});

describe('GET /health', () => {
  it('returns a body matching the shared schema', async () => {
    const response = await app.inject({ method: 'GET', url: '/health' });

    expect(response.statusCode).toBe(200);
    expect(HealthResponseSchema.parse(response.json()).service).toBe('modgarage-api');
  });

  it('allows the web origin through CORS', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/health',
      headers: { origin: WEB_ORIGIN },
    });

    expect(response.headers['access-control-allow-origin']).toBe(WEB_ORIGIN);
  });
});
