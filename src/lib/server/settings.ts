import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import type { Prisma } from '@/generated/prisma/client';
import { US_TIME_ZONE_IDS } from '@/lib/promo/usEvents';
import { isValidEmail } from '@/lib/validation';

// Admin-editable configuration stored in AppSetting. Every value is parsed
// through its schema on read (so a hand-edited or outdated row can never
// crash a page — invalid fields fall back to defaults) and on write.

// One definition of "a valid email" for the whole app (src/lib/validation.ts).
// A refine rather than a transform: stored values stay exactly as entered.
const validEmail = z.string().trim().refine(isValidEmail, 'Enter a valid email address.');
const optionalEmail = z.string().trim().refine((v) => v === '' || isValidEmail(v), 'Enter a valid email address.');

export const emailSettingsSchema = z.object({
  /** Master switch for the automatic confirmation emails sent to submitters. */
  autoRepliesEnabled: z.boolean().default(true),
  /** Display name on outgoing email ("Vareweb" <SMTP_USER>). */
  fromName: z.string().trim().min(1).max(80).default('Vareweb'),
  /** Where replies to confirmation emails go. Empty = the sending mailbox. */
  replyTo: optionalEmail.default('contact@vareweb.com'),
  /**
   * Extra recipients for the internal "new submission" alerts. The primary
   * inbox (contact@vareweb.com, see primaryAlertEmail) always gets them too.
   */
  internalRecipients: z.array(validEmail).max(10).default([]),
  companyName: z.string().trim().min(1).max(80).default('Vareweb'),
  supportEmail: optionalEmail.default('contact@vareweb.com'),
  supportPhone: z.string().trim().max(40).default('+1 (469) 466-6031'),
  businessHours: z.string().trim().max(80).default('Mon–Fri, 9am–6pm CST'),
  address: z.string().trim().max(200).default('5400 Preston Oaks Rd, Dallas, TX 75254, USA'),
  websiteUrl: z
    .string()
    .trim()
    .url()
    .max(200)
    .default(process.env.NEXT_PUBLIC_APP_URL || 'https://vareweb.com'),
});

export type EmailSettings = z.infer<typeof emailSettingsSchema>;

const eventOverrideSchema = z.object({
  enabled: z.boolean().optional(),
  leadDays: z.number().int().min(1).max(90).nullable().optional(),
  priority: z.number().int().min(-100).max(100).optional(),
});

export const promoAutomationSchema = z.object({
  /**
   * Off until an admin turns it on: generated campaigns appear on the
   * public website, so publishing them is an explicit decision.
   */
  enabled: z.boolean().default(false),
  /** Days before each event a campaign becomes active. */
  leadDays: z.number().int().min(1).max(90).default(20),
  timeZone: z.enum(US_TIME_ZONE_IDS).default('America/Chicago'),
  overlapStrategy: z.enum(['NEAREST_EVENT', 'PRIORITY']).default('NEAREST_EVENT'),
  manualOverridesAuto: z.boolean().default(true),
  events: z.record(z.string(), eventOverrideSchema).default({}),
});

export type PromoAutomationSettings = z.infer<typeof promoAutomationSchema>;

export const dashboardSettingsSchema = z.object({
  /** Sales-lead goal per calendar month; null = no target set. */
  monthlyLeadTarget: z.number().int().min(1).max(1_000_000).nullable().default(null),
});

export type DashboardSettings = z.infer<typeof dashboardSettingsSchema>;

export const newsletterAutomationSchema = z.object({
  /** Off until an admin turns it on — gates both the welcome-series job and the ongoing broadcast, never the transactional confirm/day-1 email. */
  enabled: z.boolean().default(false),
  timeZone: z.enum(US_TIME_ZONE_IDS).default('America/Chicago'),
  /** Local hour (0-23) welcome-series days and the ongoing broadcast go out at. */
  sendHour: z.number().int().min(0).max(23).default(10),
  /** Weekdays the ongoing (post-welcome-series) broadcast fires on, 0=Sunday..6=Saturday. */
  broadcastDays: z.array(z.number().int().min(0).max(6)).default([2, 4]),
});

export type NewsletterAutomationSettings = z.infer<typeof newsletterAutomationSchema>;

const SETTINGS = {
  email: emailSettingsSchema,
  'promo.automation': promoAutomationSchema,
  dashboard: dashboardSettingsSchema,
  'newsletter.automation': newsletterAutomationSchema,
} as const;

export type SettingKey = keyof typeof SETTINGS;
type SettingValue<K extends SettingKey> = z.infer<(typeof SETTINGS)[K]>;

function parseWithFallback<K extends SettingKey>(key: K, raw: unknown): SettingValue<K> {
  const schema = SETTINGS[key];
  const defaults = schema.parse({}) as SettingValue<K>;
  if (!raw || typeof raw !== 'object') return defaults;
  const full = schema.safeParse(raw);
  if (full.success) return full.data as SettingValue<K>;
  // Keep every field that is individually valid; default the rest.
  const merged: Record<string, unknown> = { ...defaults };
  for (const [field, value] of Object.entries(raw as Record<string, unknown>)) {
    const candidate = schema.safeParse({ ...merged, [field]: value });
    if (candidate.success) merged[field] = value;
  }
  return schema.parse(merged) as SettingValue<K>;
}

export async function getSetting<K extends SettingKey>(key: K): Promise<SettingValue<K>> {
  const row = await prisma.appSetting.findUnique({ where: { key } });
  return parseWithFallback(key, row?.value);
}

export class SettingValidationError extends Error {}

/**
 * Validates a partial update, keeping ONLY the fields the caller sent.
 * (Zod 4's `.partial()` still fills in `.default()` values for missing
 * fields, which would silently reset every untouched setting — e.g.
 * changing the lead time would switch automation off.)
 */
export function parseSettingPatch<K extends SettingKey>(
  key: K,
  body: unknown
): { ok: true; patch: Partial<SettingValue<K>> } | { ok: false; error: string } {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { ok: false, error: 'Invalid settings.' };
  const shape = SETTINGS[key].shape as Record<string, z.ZodType>;
  const patch: Record<string, unknown> = {};
  for (const [field, value] of Object.entries(body as Record<string, unknown>)) {
    const fieldSchema = shape[field];
    if (!fieldSchema || value === undefined) continue; // unknown keys are ignored
    const result = fieldSchema.safeParse(value);
    if (!result.success) return { ok: false, error: `${field}: ${result.error.issues[0]?.message ?? 'invalid value'}` };
    patch[field] = result.data;
  }
  return { ok: true, patch: patch as Partial<SettingValue<K>> };
}

/** Shallow-merges `patch` into the current value, validates, and saves. */
export async function updateSetting<K extends SettingKey>(
  key: K,
  patch: Partial<SettingValue<K>>,
  updatedBy?: string
): Promise<SettingValue<K>> {
  const current = await getSetting(key);
  const parsed = SETTINGS[key].safeParse({ ...current, ...patch });
  if (!parsed.success) {
    throw new SettingValidationError(parsed.error.issues[0]?.message ?? 'Invalid settings.');
  }
  const value = parsed.data as unknown as Prisma.InputJsonValue;
  await prisma.appSetting.upsert({
    where: { key },
    create: { key, value, updatedBy: updatedBy ?? null },
    update: { value, updatedBy: updatedBy ?? null },
  });
  return parsed.data as SettingValue<K>;
}
