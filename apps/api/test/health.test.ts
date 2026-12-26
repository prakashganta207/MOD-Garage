import { HealthResponseSchema } from '@modgarage/shared';
import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createTestApp } from './helpers.js';

const WEB_ORIGIN = 'http://localhost:3000';
let app: FastifyInstance;

beforeAll(async () => {
  app = await createTestApp({ WEB_ORIGIN });
});

afterAll(() => app.close());

describe('GET /health', () => {
  it('returns a body matching the shared schema', async () => {
    const response = await app.inject('/health');

    expect(response.statusCode).toBe(200);
    expect(HealthResponseSchema.parse(response.json()).service).toBe('modgarage-api');
  });
});

describe('CORS', () => {
  it('allows the web origin to send PATCH requests', async () => {
    const response = await app.inject({
      method: 'OPTIONS',
      url: '/leads/some-id',
      headers: { origin: WEB_ORIGIN, 'access-control-request-method': 'PATCH' },
    });

    expect(response.headers['access-control-allow-origin']).toBe(WEB_ORIGIN);
    expect(response.headers['access-control-allow-methods']).toContain('PATCH');
  });
});

describe('API docs', () => {
  it('describes every public endpoint', async () => {
    const response = await app.inject('/docs/json');

    expect(response.statusCode).toBe(200);
    expect(Object.keys(response.json().paths).sort()).toEqual([
      '/builds',
      '/builds/{slug}',
      '/health',
      '/installers',
      '/leads',
      '/makes',
      '/makes/{slug}/models',
      '/models/{id}/variants',
      '/variants/{id}/audio',
      '/variants/{id}/parts',
    ]);
  });
});
