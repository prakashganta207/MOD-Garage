import type { HealthResponse } from '@modgarage/shared';
import type { FastifyInstance } from 'fastify';

export async function healthRoutes(app: FastifyInstance): Promise<void> {
  app.get('/health', async (): Promise<HealthResponse> => {
    return {
      status: 'ok',
      service: 'modgarage-api',
      uptimeSeconds: Math.round(process.uptime()),
    };
  });
}
