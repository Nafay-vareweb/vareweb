// Which promo banner the public site shows right now, and how every
// campaign's status is labelled. Shared by /api/promo-banner (what visitors
// get) and the Promo Banners dashboard (what admins see) so the two can
// never disagree.

export type OverlapStrategy = 'NEAREST_EVENT' | 'PRIORITY';

export interface SelectionSettings {
  overlapStrategy: OverlapStrategy;
  /** Manual campaigns always beat automatic ones while both are live. */
  manualOverridesAuto: boolean;
}

export interface SelectableBanner {
  id: string;
  isActive: boolean;
  startDate: Date | string | null;
  endDate: Date | string | null;
  priority: number;
  source: string;
  createdAt: Date | string;
  deletedAt?: Date | string | null;
}

const ms = (v: Date | string | null | undefined) => (v === null || v === undefined ? null : new Date(v).getTime());

export function isEligibleNow(b: SelectableBanner, now: Date): boolean {
  if (!b.isActive || b.deletedAt) return false;
  const t = now.getTime();
  const start = ms(b.startDate);
  const end = ms(b.endDate);
  if (start !== null && start > t) return false;
  if (end !== null && end < t) return false;
  return true;
}

function endAsc(a: SelectableBanner, b: SelectableBanner): number {
  const ea = ms(a.endDate);
  const eb = ms(b.endDate);
  if (ea === eb) return 0;
  if (ea === null) return 1; // open-ended runs after anything with an end
  if (eb === null) return -1;
  return ea - eb;
}

const createdDesc = (a: SelectableBanner, b: SelectableBanner) => (ms(b.createdAt) ?? 0) - (ms(a.createdAt) ?? 0);

/**
 * Ordering rules:
 *  - Manual campaigns first (when manualOverridesAuto) — a deliberate,
 *    hand-made promotion should not be hidden by an automatic one.
 *  - Manual vs manual: higher priority, then newest (the original rule).
 *  - Otherwise by strategy:
 *     NEAREST_EVENT — the campaign whose window ends soonest (i.e. whose
 *       holiday is next) wins, so overlapping seasonal campaigns hand off
 *       in calendar order: Thanksgiving → Black Friday → Cyber Monday.
 *     PRIORITY — higher priority wins; ties go to the nearest event.
 */
export function compareBanners(a: SelectableBanner, b: SelectableBanner, settings: SelectionSettings): number {
  const aManual = a.source !== 'AUTO';
  const bManual = b.source !== 'AUTO';
  if (settings.manualOverridesAuto && aManual !== bManual) return aManual ? -1 : 1;
  if (aManual && bManual) return b.priority - a.priority || createdDesc(a, b);
  if (settings.overlapStrategy === 'PRIORITY') return b.priority - a.priority || endAsc(a, b) || createdDesc(a, b);
  return endAsc(a, b) || b.priority - a.priority || createdDesc(a, b);
}

export function rankEligibleBanners<T extends SelectableBanner>(banners: T[], now: Date, settings: SelectionSettings): T[] {
  return banners.filter((b) => isEligibleNow(b, now)).sort((a, b) => compareBanners(a, b, settings));
}

export function pickLiveBanner<T extends SelectableBanner>(banners: T[], now: Date, settings: SelectionSettings): T | null {
  return rankEligibleBanners(banners, now, settings)[0] ?? null;
}

export type CampaignStatus = 'live' | 'queued' | 'scheduled' | 'paused' | 'completed';

/**
 * live      — what visitors see right now
 * queued    — inside its window but outranked by the live one
 * scheduled — starts in the future
 * paused    — switched off by a person
 * completed — its window has ended (it expires on its own)
 */
export function campaignStatus(b: SelectableBanner, now: Date, liveId: string | null): CampaignStatus {
  const end = ms(b.endDate);
  if (end !== null && end < now.getTime()) return 'completed';
  if (!b.isActive) return 'paused';
  const start = ms(b.startDate);
  if (start !== null && start > now.getTime()) return 'scheduled';
  return b.id === liveId ? 'live' : 'queued';
}
