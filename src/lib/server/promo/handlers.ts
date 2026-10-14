import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { PromoBannerTheme } from '@/generated/prisma/enums';
import { getSetting, parseSettingPatch, updateSetting, SettingValidationError } from '@/lib/server/settings';
import { planEvents, runPromoScheduler } from '@/lib/server/promo/automation';
import { lastJobRuns } from '@/lib/server/jobs/runner';
import { campaignStatus, isEligibleNow, pickLiveBanner, rankEligibleBanners } from '@/lib/promo/selection';
import { civilToIsoDate } from '@/lib/promo/usEvents';
import { isRecordNotFound } from '@/lib/server/prismaErrors';
import { refreshPublicBanner } from '@/lib/server/promo/bannerCache';

// Shared by the admin (/api/admin/promo-banners*) and portal
// (/api/portal/promo-banners*, PROMOTIONS role) routes so both behave
// identically; each route only does its own auth and passes the actor.

export interface PromoActor {
  type: 'ADMIN' | 'EMPLOYEE';
  id: string;
  name: string;
}

const hexColor = z.string().trim().regex(/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i, 'Colors must be hex values like #7c4dbb.');
// The CTA renders as a link on the public site: same-site paths, http(s)
// URLs, or click-to-call / email links — never javascript:, data: or any
// other scheme that could run script.
const ctaLink = z
  .string()
  .trim()
  .max(500)
  .refine(
    (v) =>
      v === '' ||
      /^\/(?!\/)[^\s]*$/.test(v) ||
      /^https?:\/\/[^\s]+$/i.test(v) ||
      /^tel:\+?[0-9 ().-]{3,30}$/i.test(v) ||
      /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(v),
    'The link must be a site path like /contact, a full https:// address, or a tel:/mailto: link.'
  );

const baseFields = {
  theme: z.nativeEnum(PromoBannerTheme),
  title: z.string().trim().min(1, 'Title is required.').max(120),
  message: z.string().trim().min(1, 'Message is required.').max(300),
  emoji: z.string().trim().min(1, 'Emoji is required.').max(16),
  colorFrom: hexColor,
  colorTo: hexColor,
  ctaText: z.string().trim().max(40).optional().nullable(),
  ctaLink: ctaLink.optional().nullable(),
  isActive: z.boolean().optional(),
  startDate: z.string().datetime().optional().nullable(),
  endDate: z.string().datetime().optional().nullable(),
  priority: z.number().int().min(-100).max(100).optional(),
};

export const createBannerSchema = z
  .object(baseFields)
  .refine((d) => !d.startDate || !d.endDate || new Date(d.startDate) < new Date(d.endDate), {
    message: 'The end date must be after the start date.',
    path: ['endDate'],
  });

export const updateBannerSchema = z.object({
  theme: baseFields.theme.optional(),
  title: baseFields.title.optional(),
  message: baseFields.message.optional(),
  emoji: baseFields.emoji.optional(),
  colorFrom: hexColor.optional(),
  colorTo: hexColor.optional(),
  ctaText: baseFields.ctaText,
  ctaLink: baseFields.ctaLink,
  isActive: baseFields.isActive,
  startDate: baseFields.startDate,
  endDate: baseFields.endDate,
  priority: baseFields.priority,
  /** Bring back an automatic campaign that was removed. */
  restore: z.boolean().optional(),
});

type Result<T> = { ok: true; data: T; status?: number } | { ok: false; error: string; status: number };

const BANNER_SELECT = {
  id: true,
  theme: true,
  title: true,
  message: true,
  emoji: true,
  colorFrom: true,
  colorTo: true,
  ctaText: true,
  ctaLink: true,
  isActive: true,
  startDate: true,
  endDate: true,
  priority: true,
  createdByName: true,
  createdAt: true,
  updatedAt: true,
  source: true,
  eventKey: true,
  eventYear: true,
  eventDate: true,
  customizedAt: true,
  deletedAt: true,
} as const;

export async function listBanners() {
  const [banners, settings] = await Promise.all([
    prisma.promoBanner.findMany({ orderBy: [{ startDate: 'asc' }, { createdAt: 'desc' }], select: BANNER_SELECT }),
    getSetting('promo.automation'),
  ]);
  const now = new Date();
  const visible = banners.filter((b) => !b.deletedAt);
  const live = pickLiveBanner(visible, now, settings);
  return {
    banners: visible.map((b) => ({ ...b, status: campaignStatus(b, now, live?.id ?? null) })),
    removed: banners
      .filter((b) => b.deletedAt && b.source === 'AUTO' && (!b.endDate || b.endDate > now))
      .map((b) => ({ id: b.id, title: b.title, emoji: b.emoji, eventKey: b.eventKey, eventYear: b.eventYear, startDate: b.startDate, endDate: b.endDate })),
    liveId: live?.id ?? null,
    settings: { overlapStrategy: settings.overlapStrategy, manualOverridesAuto: settings.manualOverridesAuto },
  };
}

/** Banners that would be competing with this one for the same slot right now. */
async function overlapWarning(id: string | null, window: { isActive: boolean; startDate: Date | null; endDate: Date | null }) {
  if (!window.isActive) return null;
  const others = await prisma.promoBanner.findMany({
    where: { deletedAt: null, isActive: true, ...(id ? { id: { not: id } } : {}) },
    select: { id: true, title: true, isActive: true, startDate: true, endDate: true, priority: true, source: true, createdAt: true },
  });
  const overlapping = others.filter((o) => {
    const aStart = window.startDate?.getTime() ?? -Infinity;
    const aEnd = window.endDate?.getTime() ?? Infinity;
    const bStart = o.startDate?.getTime() ?? -Infinity;
    const bEnd = o.endDate?.getTime() ?? Infinity;
    return aStart <= bEnd && bStart <= aEnd;
  });
  if (overlapping.length === 0) return null;
  const names = overlapping.slice(0, 3).map((o) => `“${o.title}”`).join(', ');
  return `Overlaps with ${names}${overlapping.length > 3 ? ` and ${overlapping.length - 3} more` : ''}. Only one banner shows at a time — the overlap rule on this page decides which.`;
}

export async function createBanner(body: unknown, actor: PromoActor): Promise<Result<{ banner: unknown; warning: string | null }>> {
  const parsed = createBannerSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.', status: 400 };
  const { startDate, endDate, ctaLink: link, ctaText, ...rest } = parsed.data;
  const data = {
    ...rest,
    ctaText: ctaText || null,
    ctaLink: link || null,
    startDate: startDate ? new Date(startDate) : null,
    endDate: endDate ? new Date(endDate) : null,
  };
  const banner = await prisma.promoBanner.create({
    data: { ...data, source: 'MANUAL', createdByType: actor.type, createdById: actor.id, createdByName: actor.name },
    select: BANNER_SELECT,
  });
  const warning = await overlapWarning(banner.id, { isActive: banner.isActive, startDate: banner.startDate, endDate: banner.endDate });
  refreshPublicBanner();
  return { ok: true, data: { banner, warning }, status: 201 };
}

export async function updateBanner(id: string, body: unknown): Promise<Result<{ banner: unknown; warning: string | null }>> {
  const parsed = updateBannerSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid data.', status: 400 };
  const current = await prisma.promoBanner.findUnique({ where: { id }, select: { source: true, startDate: true, endDate: true, isActive: true, deletedAt: true } });
  if (!current) return { ok: false, error: 'Banner not found.', status: 404 };

  const { startDate, endDate, restore, ctaLink: link, ctaText, ...rest } = parsed.data;
  const nextStart = startDate !== undefined ? (startDate ? new Date(startDate) : null) : current.startDate;
  const nextEnd = endDate !== undefined ? (endDate ? new Date(endDate) : null) : current.endDate;
  if (nextStart && nextEnd && nextStart >= nextEnd) return { ok: false, error: 'The end date must be after the start date.', status: 400 };

  // Editing anything other than the on/off switch marks an automatic
  // campaign as customized, so the scheduler never overwrites the edit.
  const contentEdited = Object.keys(rest).some((k) => k !== 'isActive') || startDate !== undefined || endDate !== undefined || link !== undefined || ctaText !== undefined;

  try {
    const banner = await prisma.promoBanner.update({
      where: { id },
      data: {
        ...rest,
        ...(ctaText !== undefined ? { ctaText: ctaText || null } : {}),
        ...(link !== undefined ? { ctaLink: link || null } : {}),
        ...(startDate !== undefined ? { startDate: nextStart } : {}),
        ...(endDate !== undefined ? { endDate: nextEnd } : {}),
        ...(current.source === 'AUTO' && contentEdited ? { customizedAt: new Date() } : {}),
        ...(restore ? { deletedAt: null, isActive: true } : {}),
      },
      select: BANNER_SELECT,
    });
    const warning = await overlapWarning(banner.id, { isActive: banner.isActive, startDate: banner.startDate, endDate: banner.endDate });
    refreshPublicBanner();
    return { ok: true, data: { banner, warning } };
  } catch (err) {
    if (isRecordNotFound(err)) return { ok: false, error: 'Banner not found.', status: 404 };
    throw err;
  }
}

/**
 * Manual banners are deleted. Automatic ones are soft-deleted so their
 * (event, year) slot stays taken — otherwise the scheduler would simply
 * recreate a campaign someone deliberately removed.
 */
export async function deleteBanner(id: string): Promise<Result<{ softDeleted: boolean }>> {
  const current = await prisma.promoBanner.findUnique({ where: { id }, select: { source: true } });
  if (!current) return { ok: false, error: 'Banner not found.', status: 404 };
  if (current.source === 'AUTO') {
    await prisma.promoBanner.update({ where: { id }, data: { deletedAt: new Date(), isActive: false } });
    refreshPublicBanner();
    return { ok: true, data: { softDeleted: true } };
  }
  await prisma.promoBanner.delete({ where: { id } });
  refreshPublicBanner();
  return { ok: true, data: { softDeleted: false } };
}

// ── Automation ──────────────────────────────────────────────────────────

export async function getAutomationOverview() {
  const now = new Date();
  const settings = await getSetting('promo.automation');
  const plans = planEvents(settings, now);
  const [runs, preview] = await Promise.all([lastJobRuns('promo.schedule', 5), runPromoScheduler({ now, dryRun: true, settings })]);
  // Soonest upcoming event first — what an admin wants to review next.
  const ordered = [...plans].sort((a, b) => (a.windows[0]?.start.getTime() ?? Infinity) - (b.windows[0]?.start.getTime() ?? Infinity));
  return {
    settings,
    events: ordered.map((p) => ({
      key: p.def.key,
      name: p.def.name,
      theme: p.def.theme,
      kind: p.def.kind,
      rule: p.def.rule,
      enabled: p.enabled,
      defaultEnabled: p.def.defaultEnabled,
      leadDays: p.leadDays,
      leadDaysOverride: settings.events[p.def.key]?.leadDays ?? null,
      priority: p.priority,
      copy: p.def.copy,
      next: p.windows[0]
        ? {
            eventYear: p.windows[0].eventYear,
            eventDate: civilToIsoDate(p.windows[0].eventDate),
            start: p.windows[0].start.toISOString(),
            end: p.windows[0].end.toISOString(),
          }
        : null,
    })),
    pending: preview.created,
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

export async function updateAutomation(body: unknown, updatedBy: string): Promise<Result<{ settings: unknown; report: unknown }>> {
  const parsed = parseSettingPatch('promo.automation', body);
  if (!parsed.ok) return { ok: false, error: parsed.error, status: 400 };
  try {
    const current = await getSetting('promo.automation');
    const patch = { ...parsed.patch };
    // Per-event overrides merge field by field, so toggling one event
    // never drops another event's lead-time or priority override.
    if (parsed.patch.events) {
      const merged = { ...current.events };
      for (const [eventKey, override] of Object.entries(parsed.patch.events)) {
        merged[eventKey] = { ...(merged[eventKey] ?? {}), ...override };
      }
      patch.events = merged;
    }
    const settings = await updateSetting('promo.automation', patch, updatedBy);
    // Apply right away rather than waiting for the next hourly tick.
    const report = settings.enabled ? await runPromoScheduler({ settings }) : null;
    refreshPublicBanner();
    return { ok: true, data: { settings, report } };
  } catch (err) {
    if (err instanceof SettingValidationError) return { ok: false, error: err.message, status: 400 };
    throw err;
  }
}

/** What the public site shows right now (shared with /api/promo-banner). */
export async function currentPublicBanner(now = new Date()) {
  const [eligible, settings] = await Promise.all([
    prisma.promoBanner.findMany({
      where: {
        isActive: true,
        deletedAt: null,
        AND: [{ OR: [{ startDate: null }, { startDate: { lte: now } }] }, { OR: [{ endDate: null }, { endDate: { gte: now } }] }],
      },
      select: {
        id: true, theme: true, title: true, message: true, emoji: true, colorFrom: true, colorTo: true,
        ctaText: true, ctaLink: true, isActive: true, startDate: true, endDate: true, priority: true, source: true, createdAt: true,
      },
    }),
    getSetting('promo.automation'),
  ]);
  const ranked = rankEligibleBanners(eligible.filter((b) => isEligibleNow(b, now)), now, settings);
  return ranked[0] ?? null;
}
