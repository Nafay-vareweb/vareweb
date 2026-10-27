import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getSetting, parseSettingPatch, updateSetting, SettingValidationError } from '@/lib/server/settings';
import { lastJobRuns } from '@/lib/server/jobs/runner';

// Shared by the admin (/api/admin/newsletter/*) and portal
// (/api/portal/newsletter/*, NEWSLETTER role) routes so both behave
// identically; each route only does its own auth and passes the actor.

export interface NewsletterActor {
  type: 'ADMIN' | 'EMPLOYEE';
  id: string;
  name: string;
}

type Result<T> = { ok: true; data: T; status?: number } | { ok: false; error: string; status: number };

const contentSchema = z.object({
  subject: z.string().trim().min(1, 'Subject is required.').max(200),
  preheader: z.string().trim().max(200).default(''),
  heading: z.string().trim().min(1, 'Heading is required.').max(200),
  body: z.string().trim().min(1, 'Body is required.').max(10_000),
  ctaLabel: z.string().trim().max(60).default(''),
  ctaUrl: z.string().trim().max(500).default(''),
});
type Content = z.infer<typeof contentSchema>;

function contentColumns(c: Content) {
  return { subject: c.subject, preheader: c.preheader || null, heading: c.heading, body: c.body, ctaLabel: c.ctaLabel || null, ctaUrl: c.ctaUrl || null };
}

function contentView(row: { subject: string; preheader: string | null; heading: string; body: string; ctaLabel: string | null; ctaUrl: string | null }): Content {
  return { subject: row.subject, preheader: row.preheader ?? '', heading: row.heading, body: row.body, ctaLabel: row.ctaLabel ?? '', ctaUrl: row.ctaUrl ?? '' };
}

// ── Subscribers ──────────────────────────────────────────────────────────

const SUBSCRIBER_STATUSES = ['PENDING_CONFIRM', 'ACTIVE', 'UNSUBSCRIBED'] as const;
type SubscriberStatus = (typeof SUBSCRIBER_STATUSES)[number];
function isSubscriberStatus(v: unknown): v is SubscriberStatus {
  return typeof v === 'string' && (SUBSCRIBER_STATUSES as readonly string[]).includes(v);
}

export async function listSubscribers(query: { page?: number; pageSize?: number; status?: string; search?: string }) {
  const page = Math.max(1, query.page ?? 1);
  const pageSize = Math.min(100, Math.max(1, query.pageSize ?? 25));
  const status = isSubscriberStatus(query.status) ? query.status : undefined;
  const search = query.search?.trim().toLowerCase().slice(0, 191);

  const where = { ...(status ? { status } : {}), ...(search ? { email: { contains: search } } : {}) };
  const [total, counts, rows] = await Promise.all([
    prisma.newsletterSubscriber.count({ where }),
    prisma.newsletterSubscriber.groupBy({ by: ['status'], _count: { _all: true } }),
    prisma.newsletterSubscriber.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: { id: true, email: true, name: true, status: true, stage: true, welcomeDay: true, confirmedAt: true, unsubscribedAt: true, source: true, createdAt: true },
    }),
  ]);
  const byStatus: Record<string, number> = {};
  for (const c of counts) byStatus[c.status] = c._count._all;
  return {
    subscribers: rows.map((r) => ({ ...r, confirmedAt: r.confirmedAt?.toISOString() ?? null, unsubscribedAt: r.unsubscribedAt?.toISOString() ?? null, createdAt: r.createdAt.toISOString() })),
    total,
    page,
    pageSize,
    counts: byStatus,
  };
}

// ── Welcome-series steps ─────────────────────────────────────────────────

export async function listSteps() {
  const rows = await prisma.newsletterStep.findMany({ orderBy: { day: 'asc' } });
  const byDay = new Map(rows.map((r) => [r.day, r]));
  return Array.from({ length: 7 }, (_, i) => {
    const day = i + 1;
    const row = byDay.get(day);
    return row
      ? { day, enabled: row.enabled, content: contentView(row), updatedByName: row.updatedByName, updatedAt: row.updatedAt.toISOString() }
      : { day, enabled: false, content: null, updatedByName: null, updatedAt: null };
  });
}

const stepPatchSchema = z.object({ enabled: z.boolean().optional(), content: contentSchema.optional() });

export async function updateStep(day: number, body: unknown, actor: NewsletterActor): Promise<Result<{ day: number }>> {
  if (!Number.isInteger(day) || day < 1 || day > 7) return { ok: false, error: 'Invalid day.', status: 400 };
  const parsed = stepPatchSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.', status: 400 };
  if (parsed.data.enabled === undefined && !parsed.data.content) return { ok: false, error: 'Nothing to save.', status: 400 };

  const existing = await prisma.newsletterStep.findUnique({ where: { day }, select: { day: true } });
  if (!existing && !parsed.data.content) {
    return { ok: false, error: 'This day has no content yet — run the newsletter seed script first.', status: 400 };
  }

  await prisma.newsletterStep.upsert({
    where: { day },
    create: { day, enabled: parsed.data.enabled ?? true, ...contentColumns(parsed.data.content!), updatedByName: actor.name },
    update: {
      ...(parsed.data.content ? contentColumns(parsed.data.content) : {}),
      ...(parsed.data.enabled !== undefined ? { enabled: parsed.data.enabled } : {}),
      updatedByName: actor.name,
    },
  });
  return { ok: true, data: { day } };
}

// ── Ongoing-cadence content queue ────────────────────────────────────────

function issueView(row: {
  id: string;
  order: number;
  topic: string | null;
  isReady: boolean;
  subject: string;
  preheader: string | null;
  heading: string;
  body: string;
  ctaLabel: string | null;
  ctaUrl: string | null;
  createdByName: string;
  sentAt: Date | null;
  recipientCount: number | null;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id: row.id,
    order: row.order,
    topic: row.topic,
    isReady: row.isReady,
    content: contentView(row),
    createdByName: row.createdByName,
    sentAt: row.sentAt?.toISOString() ?? null,
    recipientCount: row.recipientCount,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function listIssues(query: { includeSent?: boolean } = {}) {
  const rows = await prisma.newsletterIssue.findMany({
    where: query.includeSent ? {} : { sentAt: null },
    orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
  });
  return rows.map(issueView);
}

const issueExtra = { topic: z.string().trim().max(120).optional().nullable(), isReady: z.boolean().optional() };
const createIssueSchema = contentSchema.extend(issueExtra);
const updateIssueSchema = contentSchema.partial().extend(issueExtra);

export async function createIssue(body: unknown, actor: NewsletterActor): Promise<Result<ReturnType<typeof issueView>>> {
  const parsed = createIssueSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.', status: 400 };
  const { topic, isReady, ...content } = parsed.data;
  const maxOrder = await prisma.newsletterIssue.aggregate({ _max: { order: true }, where: { sentAt: null } });
  const row = await prisma.newsletterIssue.create({
    data: {
      ...contentColumns(content),
      topic: topic || null,
      isReady: isReady ?? false,
      order: (maxOrder._max.order ?? 0) + 1,
      createdByType: actor.type,
      createdById: actor.id,
      createdByName: actor.name,
    },
  });
  return { ok: true, data: issueView(row), status: 201 };
}

export async function updateIssue(id: string, body: unknown): Promise<Result<ReturnType<typeof issueView>>> {
  const parsed = updateIssueSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.', status: 400 };
  const current = await prisma.newsletterIssue.findUnique({ where: { id } });
  if (!current) return { ok: false, error: 'Issue not found.', status: 404 };
  if (current.sentAt) return { ok: false, error: 'This issue has already been sent and can no longer be edited.', status: 400 };

  const { topic, isReady, ...content } = parsed.data;
  const hasContent = Object.keys(content).length > 0;
  const row = await prisma.newsletterIssue.update({
    where: { id },
    data: {
      ...(hasContent ? contentColumns(content as Content) : {}),
      ...(topic !== undefined ? { topic: topic || null } : {}),
      ...(isReady !== undefined ? { isReady } : {}),
    },
  });
  return { ok: true, data: issueView(row) };
}

export async function deleteIssue(id: string): Promise<Result<{ deleted: boolean }>> {
  const current = await prisma.newsletterIssue.findUnique({ where: { id }, select: { sentAt: true } });
  if (!current) return { ok: false, error: 'Issue not found.', status: 404 };
  if (current.sentAt) return { ok: false, error: 'This issue has already been sent and is kept as a record.', status: 400 };
  await prisma.newsletterIssue.delete({ where: { id } });
  return { ok: true, data: { deleted: true } };
}

export async function reorderIssues(body: unknown): Promise<Result<{ reordered: number }>> {
  const orderedIds = (body as { orderedIds?: unknown })?.orderedIds;
  if (!Array.isArray(orderedIds) || orderedIds.length === 0 || !orderedIds.every((v) => typeof v === 'string')) {
    return { ok: false, error: 'Invalid order.', status: 400 };
  }
  const updates = await prisma.$transaction(
    orderedIds.map((id, index) => prisma.newsletterIssue.updateMany({ where: { id, sentAt: null }, data: { order: index } }))
  );
  return { ok: true, data: { reordered: updates.reduce((sum, r) => sum + r.count, 0) } };
}

// ── Automation ────────────────────────────────────────────────────────────

export async function getNewsletterAutomationOverview() {
  const [settings, runs, subscriberCounts, readyQueueDepth, nextIssue] = await Promise.all([
    getSetting('newsletter.automation'),
    lastJobRuns('newsletter.sequencer', 5),
    prisma.newsletterSubscriber.groupBy({ by: ['status'], _count: { _all: true } }),
    prisma.newsletterIssue.count({ where: { isReady: true, sentAt: null } }),
    prisma.newsletterIssue.findFirst({
      where: { isReady: true, sentAt: null },
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
      select: { id: true, topic: true, subject: true },
    }),
  ]);
  const subscribersByStatus: Record<string, number> = {};
  for (const c of subscriberCounts) subscribersByStatus[c.status] = c._count._all;
  return {
    settings,
    subscribersByStatus,
    readyQueueDepth,
    nextIssue,
    runs: runs.map((r) => ({
      id: r.id,
      trigger: r.trigger,
      status: r.status,
      startedAt: r.startedAt.toISOString(),
      finishedAt: r.finishedAt?.toISOString() ?? null,
      error: r.error,
      detail: r.detail,
    })),
  };
}

export async function updateNewsletterAutomation(body: unknown, updatedBy: string): Promise<Result<{ settings: unknown }>> {
  const parsed = parseSettingPatch('newsletter.automation', body);
  if (!parsed.ok) return { ok: false, error: parsed.error, status: 400 };
  try {
    const settings = await updateSetting('newsletter.automation', parsed.patch, updatedBy);
    return { ok: true, data: { settings } };
  } catch (err) {
    if (err instanceof SettingValidationError) return { ok: false, error: err.message, status: 400 };
    throw err;
  }
}
