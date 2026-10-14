import { prisma } from '@/lib/prisma';
import type { PromoBannerTheme } from '@/generated/prisma/enums';
import { getSetting, type PromoAutomationSettings } from '@/lib/server/settings';
import { isUniqueViolation } from '@/lib/server/prismaErrors';
import { PROMO_BANNER_PRESETS } from '@/lib/promoBannerThemes';
import { US_EVENTS, upcomingWindows, type CampaignWindow, type UsEventDefinition } from '@/lib/promo/usEvents';
import { refreshPublicBanner } from '@/lib/server/promo/bannerCache';

// Generates promo-banner campaigns for upcoming US events. Idempotent: the
// (eventKey, eventYear) unique index means a campaign is created at most
// once, however often this runs or on however many servers at once.
//
// Rules:
//  - Never creates a campaign whose window has already ended (a missed
//    deployment or scheduler outage can't resurrect an expired promotion;
//    a campaign whose window is already open is created and goes live).
//  - Never touches a campaign a person has customized or deleted.
//  - Re-times an untouched campaign that hasn't started yet when the lead
//    time or time zone setting changes; a running campaign is left alone.
//  - Next year's events appear automatically (the look-ahead spans years).

export interface EventSchedulePlan {
  def: UsEventDefinition;
  enabled: boolean;
  leadDays: number;
  priority: number;
  windows: CampaignWindow[];
}

export function planEvents(settings: PromoAutomationSettings, now: Date): EventSchedulePlan[] {
  return US_EVENTS.map((def) => {
    const override = settings.events[def.key] ?? {};
    const enabled = override.enabled ?? def.defaultEnabled;
    const leadDays = override.leadDays ?? settings.leadDays;
    const priority = override.priority ?? def.defaultPriority;
    return { def, enabled, leadDays, priority, windows: upcomingWindows(def, now, leadDays, settings.timeZone) };
  });
}

export interface SchedulerReport {
  enabled: boolean;
  created: Array<{ eventKey: string; eventYear: number; start: string; end: string }>;
  retimed: Array<{ eventKey: string; eventYear: number; start: string; end: string }>;
  skipped: Array<{ eventKey: string; eventYear: number; reason: string }>;
  errors: Array<{ eventKey: string; eventYear: number; error: string }>;
}

export async function runPromoScheduler(options: { now?: Date; dryRun?: boolean; settings?: PromoAutomationSettings } = {}): Promise<SchedulerReport> {
  const now = options.now ?? new Date();
  const settings = options.settings ?? (await getSetting('promo.automation'));
  const report: SchedulerReport = { enabled: settings.enabled, created: [], retimed: [], skipped: [], errors: [] };
  if (!settings.enabled && !options.dryRun) return report;

  const plans = planEvents(settings, now).filter((p) => p.enabled);
  const keys = plans.map((p) => p.def.key);
  const existing = await prisma.promoBanner.findMany({
    where: { eventKey: { in: keys }, eventYear: { not: null } },
    select: { id: true, eventKey: true, eventYear: true, startDate: true, endDate: true, customizedAt: true, deletedAt: true, priority: true },
  });
  const byKey = new Map(existing.map((b) => [`${b.eventKey}:${b.eventYear}`, b]));

  for (const plan of plans) {
    for (const w of plan.windows) {
      const slot = `${w.eventKey}:${w.eventYear}`;
      const current = byKey.get(slot);
      const iso = { start: w.start.toISOString(), end: w.end.toISOString() };

      try {
        if (!current) {
          if (!options.dryRun) {
            const preset = PROMO_BANNER_PRESETS[plan.def.theme];
            await prisma.promoBanner.create({
              data: {
                theme: plan.def.theme as PromoBannerTheme,
                title: plan.def.copy.title,
                message: plan.def.copy.message,
                emoji: preset.emoji,
                colorFrom: preset.colorFrom,
                colorTo: preset.colorTo,
                ctaText: plan.def.copy.ctaText,
                ctaLink: plan.def.copy.ctaLink,
                isActive: true,
                startDate: w.start,
                endDate: w.end,
                priority: plan.priority,
                source: 'AUTO',
                eventKey: w.eventKey,
                eventYear: w.eventYear,
                eventDate: w.eventInstant,
                createdByType: 'SYSTEM',
                createdById: 'scheduler',
                createdByName: 'Automatic scheduler',
              },
            });
          }
          report.created.push({ eventKey: w.eventKey, eventYear: w.eventYear, ...iso });
          continue;
        }

        if (current.deletedAt) {
          report.skipped.push({ eventKey: w.eventKey, eventYear: w.eventYear, reason: 'Removed by an admin' });
          continue;
        }
        if (current.customizedAt) {
          report.skipped.push({ eventKey: w.eventKey, eventYear: w.eventYear, reason: 'Edited by an admin' });
          continue;
        }

        const sameDates = current.startDate?.getTime() === w.start.getTime() && current.endDate?.getTime() === w.end.getTime();
        // Only campaigns that haven't started move. If a longer lead time
        // puts the new start in the past, the campaign simply starts now —
        // its end is still in the future (upcomingWindows guarantees that).
        const notStarted = !current.startDate || current.startDate.getTime() > now.getTime();
        if (!sameDates && notStarted) {
          if (!options.dryRun) {
            await prisma.promoBanner.update({
              where: { id: current.id },
              data: { startDate: w.start, endDate: w.end, eventDate: w.eventInstant, priority: plan.priority },
            });
          }
          report.retimed.push({ eventKey: w.eventKey, eventYear: w.eventYear, ...iso });
        } else if (current.priority !== plan.priority && !options.dryRun) {
          await prisma.promoBanner.update({ where: { id: current.id }, data: { priority: plan.priority } });
        }
      } catch (err) {
        if (isUniqueViolation(err)) {
          // Another server created it between our read and write — fine.
          report.skipped.push({ eventKey: w.eventKey, eventYear: w.eventYear, reason: 'Created concurrently' });
          continue;
        }
        const message = err instanceof Error ? err.message : String(err);
        console.error(`[promo] failed to schedule ${slot}`, err);
        report.errors.push({ eventKey: w.eventKey, eventYear: w.eventYear, error: message.slice(0, 300) });
      }
    }
  }

  if (report.created.length || report.retimed.length || report.errors.length) {
    console.info(
      `[promo] scheduler: created=${report.created.length} retimed=${report.retimed.length} skipped=${report.skipped.length} errors=${report.errors.length}`
    );
  }
  if (!options.dryRun && (report.created.length > 0 || report.retimed.length > 0)) refreshPublicBanner();
  return report;
}
