import { addDays, civilDateInZone, weekdayOf, zonedTimeToUtc } from '@/lib/promo/usEvents';
import type { NewsletterAutomationSettings } from '@/lib/server/settings';

// Pure date math shared by the confirm route (schedules day 2) and the
// sequencer job (schedules days 3-7 and decides the broadcast window) —
// kept out of both so neither needs to import the other.

/** The UTC instant for the next welcome-series day's send: tomorrow at `sendHour`, in `timeZone`. */
export function nextWelcomeSendAt(from: Date, settings: Pick<NewsletterAutomationSettings, 'timeZone' | 'sendHour'>): Date {
  const tomorrow = addDays(civilDateInZone(from, settings.timeZone), 1);
  return zonedTimeToUtc(tomorrow, settings.timeZone, settings.sendHour, 0);
}

/** Whether `now` falls inside today's broadcast window (a configured weekday, open for `windowMinutes` from `sendHour`). */
export function broadcastWindow(
  now: Date,
  settings: Pick<NewsletterAutomationSettings, 'timeZone' | 'sendHour' | 'broadcastDays'>,
  windowMinutes = 30
): { open: boolean; windowStart: Date; windowEnd: Date } {
  const civil = civilDateInZone(now, settings.timeZone);
  const weekday = weekdayOf(civil);
  const windowStart = zonedTimeToUtc(civil, settings.timeZone, settings.sendHour, 0);
  const windowEnd = new Date(windowStart.getTime() + windowMinutes * 60_000);
  const open = settings.broadcastDays.includes(weekday) && now.getTime() >= windowStart.getTime() && now.getTime() < windowEnd.getTime();
  return { open, windowStart, windowEnd };
}
