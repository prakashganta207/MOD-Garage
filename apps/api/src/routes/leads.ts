import {
  CreateLeadResponseSchema,
  CreateLeadSchema,
  ErrorResponseSchema,
  LeadSchema,
  UpdateLeadSchema,
  type Lead,
} from '@modgarage/shared';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';
import type { Db } from '../db.js';
import { badRequest, notFound } from '../errors.js';
import type { Prisma } from '../generated/prisma/client.js';

const tags = ['leads'];
const MAX_LEADS_LISTED = 200;

const leadInclude = { build: true, installer: true } satisfies Prisma.LeadInclude;
type LeadRow = Prisma.LeadGetPayload<{ include: typeof leadInclude }>;

const toLead = (row: LeadRow): Lead => ({ ...row, createdAt: row.createdAt.toISOString() });

/** Public: a customer asks for a quote. */
export const leadRoutes: FastifyPluginAsyncZod<{ db: Db }> = async (app, { db }) => {
  app.post(
    '/leads',
    {
      schema: {
        tags,
        summary: 'Ask up to 3 installers for a quote',
        body: CreateLeadSchema,
        response: {
          201: CreateLeadResponseSchema,
          400: ErrorResponseSchema,
          404: ErrorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { installerIds: requestedIds, ...lead } = request.body;
      const installerIds = [...new Set(requestedIds)];

      const [build, installerCount] = await Promise.all([
        db.build.findUnique({ where: { id: lead.buildId }, select: { id: true } }),
        db.installer.count({ where: { id: { in: installerIds } } }),
      ]);
      if (!build) throw notFound('Build');
      if (installerCount !== installerIds.length) throw badRequest('Unknown installer');

      const targets = installerIds.length > 0 ? installerIds : [null];
      const leads = await db.lead.createManyAndReturn({
        data: targets.map((installerId) => ({ ...lead, installerId })),
        select: { id: true, installerId: true, status: true },
      });
      return reply.code(201).send({ leads });
    },
  );
};

/** Dashboard only: these return personal data. See DASHBOARD_ENABLED in app.ts. */
export const leadAdminRoutes: FastifyPluginAsyncZod<{ db: Db }> = async (app, { db }) => {
  app.get(
    '/leads',
    {
      schema: {
        tags,
        summary: `List the newest ${MAX_LEADS_LISTED} leads (needs DASHBOARD_ENABLED)`,
        response: { 200: z.array(LeadSchema) },
      },
    },
    async () => {
      const rows = await db.lead.findMany({
        include: leadInclude,
        orderBy: { createdAt: 'desc' },
        take: MAX_LEADS_LISTED,
      });
      return rows.map(toLead);
    },
  );

  app.patch(
    '/leads/:id',
    {
      schema: {
        tags,
        summary: 'Change the status of a lead (needs DASHBOARD_ENABLED)',
        params: z.object({ id: z.string() }),
        body: UpdateLeadSchema,
        response: { 200: LeadSchema, 404: ErrorResponseSchema },
      },
    },
    async (request) => {
      const { id } = request.params;
      const existing = await db.lead.findUnique({ where: { id }, select: { id: true } });
      if (!existing) throw notFound('Lead');
      return toLead(
        await db.lead.update({ where: { id }, data: request.body, include: leadInclude }),
      );
    },
  );
};
