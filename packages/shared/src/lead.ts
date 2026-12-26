import { z } from 'zod';

export const InstallerSchema = z.object({
  id: z.string(),
  name: z.string(),
  city: z.string(),
  area: z.string(),
  lat: z.number(),
  lng: z.number(),
  phone: z.string(),
});
export type Installer = z.infer<typeof InstallerSchema>;

export const LeadStatusSchema = z.enum(['NEW', 'QUOTED', 'BOOKED', 'CLOSED']);
export type LeadStatus = z.infer<typeof LeadStatusSchema>;

const INDIAN_MOBILE = /^(?:\+?91|0)?([6-9]\d{9})$/;

/** Accepts common ways of typing an Indian mobile number and returns +91XXXXXXXXXX. */
export const IndianMobileSchema = z
  .string()
  .transform((value) => value.replace(/[\s-]/g, ''))
  .pipe(z.string().regex(INDIAN_MOBILE, 'Enter a 10-digit Indian mobile number'))
  .transform((value) => `+91${value.slice(-10)}`);

export const MAX_INSTALLERS_PER_LEAD = 3;

export const CreateLeadSchema = z.object({
  buildId: z.string().min(1),
  customerName: z.string().trim().min(1).max(100),
  phone: IndianMobileSchema,
  city: z.string().trim().min(1).max(100),
  message: z.string().trim().max(1000).default(''),
  /** One lead is created per installer. Empty creates one unassigned lead. */
  installerIds: z.array(z.string().min(1)).max(MAX_INSTALLERS_PER_LEAD).default([]),
});
export type CreateLead = z.input<typeof CreateLeadSchema>;

/** Deliberately leaves out the customer's details: the caller already has them. */
export const CreateLeadResponseSchema = z.object({
  leads: z.array(
    z.object({ id: z.string(), installerId: z.string().nullable(), status: LeadStatusSchema }),
  ),
});
export type CreateLeadResponse = z.infer<typeof CreateLeadResponseSchema>;

export const LeadSchema = z.object({
  id: z.string(),
  status: LeadStatusSchema,
  customerName: z.string(),
  phone: z.string(),
  city: z.string(),
  message: z.string(),
  createdAt: z.iso.datetime(),
  build: z.object({ id: z.string(), shareSlug: z.string() }),
  installer: z.object({ id: z.string(), name: z.string(), area: z.string() }).nullable(),
});
export type Lead = z.infer<typeof LeadSchema>;

export const UpdateLeadSchema = z.object({ status: LeadStatusSchema });
export type UpdateLead = z.infer<typeof UpdateLeadSchema>;
