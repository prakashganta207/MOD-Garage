import { CreateLeadResponseSchema, InstallerSchema, LeadSchema } from '@modgarage/shared';
import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { createTestApp } from './helpers.js';

let app: FastifyInstance;
let buildId: string;

beforeAll(async () => {
  app = await createTestApp({ DASHBOARD_ENABLED: 'true' });
  const build = await app.inject({
    method: 'POST',
    url: '/builds',
    payload: { variantId: 'hunter-350-metro', partIds: [] },
  });
  buildId = build.json().id;
});

afterAll(() => app.close());

const createLead = (overrides: object = {}) =>
  app.inject({
    method: 'POST',
    url: '/leads',
    payload: {
      buildId,
      customerName: 'Test Rider',
      phone: '98765 43210',
      city: 'Chennai',
      ...overrides,
    },
  });

describe('GET /installers', () => {
  it('filters by city, ignoring case', async () => {
    const areas = async (url: string) =>
      z
        .array(InstallerSchema)
        .parse((await app.inject(url)).json())
        .map((installer) => installer.area)
        .sort();

    expect(await areas('/installers?city=chennai')).toEqual([
      'Guindy',
      'OMR',
      'Tambaram',
      'Velachery',
    ]);
    expect(await areas('/installers')).toHaveLength(5);
  });
});

describe('leads', () => {
  it('creates one lead per installer, then lists and updates them', async () => {
    const created = await createLead({ installerIds: ['sample-omr', 'sample-guindy'] });
    expect(created.statusCode).toBe(201);
    const { leads } = CreateLeadResponseSchema.parse(created.json());
    expect(leads.map((lead) => lead.installerId).sort()).toEqual(['sample-guindy', 'sample-omr']);

    const listed = z.array(LeadSchema).parse((await app.inject('/leads')).json());
    const first = listed.find((lead) => lead.id === leads[0]?.id);
    expect(first).toMatchObject({ phone: '+919876543210', status: 'NEW', build: { id: buildId } });

    const updated = await app.inject({
      method: 'PATCH',
      url: `/leads/${leads[0]?.id}`,
      payload: { status: 'QUOTED' },
    });
    expect(LeadSchema.parse(updated.json()).status).toBe('QUOTED');
  });

  it('creates one unassigned lead when no installer is chosen', async () => {
    const { leads } = CreateLeadResponseSchema.parse((await createLead()).json());
    expect(leads).toHaveLength(1);
    expect(leads[0]?.installerId).toBeNull();
  });

  it.each([
    ['a bad phone number', { phone: '12345' }, 400],
    ['more than 3 installers', { installerIds: ['a', 'b', 'c', 'd'] }, 400],
    ['an unknown installer', { installerIds: ['nope'] }, 400],
    ['an unknown build', { buildId: 'nope' }, 404],
  ])('rejects %s', async (_case, overrides, statusCode) => {
    expect((await createLead(overrides)).statusCode).toBe(statusCode);
  });

  it('rejects an unknown status and an unknown lead', async () => {
    const patch = (id: string, status: string) =>
      app.inject({ method: 'PATCH', url: `/leads/${id}`, payload: { status } });
    expect((await patch('nope', 'LOST')).statusCode).toBe(400);
    expect((await patch('nope', 'CLOSED')).statusCode).toBe(404);
  });

  it('hides customer data when the dashboard is off', async () => {
    const publicApp = await createTestApp();
    try {
      expect((await publicApp.inject('/leads')).statusCode).toBe(404);
      const patch = await publicApp.inject({
        method: 'PATCH',
        url: '/leads/any',
        payload: { status: 'CLOSED' },
      });
      expect(patch.statusCode).toBe(404);
    } finally {
      await publicApp.close();
    }
  });
});
