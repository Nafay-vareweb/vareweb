// US promotional calendar: event definitions + timezone-correct date math.
// Pure and dependency-free so the scheduler (server), the Promo Banners
// page (client) and the unit tests all compute the exact same dates.
//
// Dates are handled as civil (wall-calendar) dates and only converted to
// UTC instants at the edges, in a named IANA zone, so DST transitions are
// handled by the platform's tz database rather than fixed offsets.

import type { PromoBannerThemeId } from '@/lib/promoBannerThemes';

export const US_TIME_ZONES = [
  { id: 'America/New_York', label: 'Eastern — New York' },
  { id: 'America/Chicago', label: 'Central — Chicago / Dallas' },
  { id: 'America/Denver', label: 'Mountain — Denver' },
  { id: 'America/Phoenix', label: 'Mountain, no DST — Phoenix' },
  { id: 'America/Los_Angeles', label: 'Pacific — Los Angeles' },
  { id: 'America/Anchorage', label: 'Alaska — Anchorage' },
  { id: 'Pacific/Honolulu', label: 'Hawaii — Honolulu' },
] as const;

export type UsTimeZone = (typeof US_TIME_ZONES)[number]['id'];
export const US_TIME_ZONE_IDS = US_TIME_ZONES.map((z) => z.id) as [UsTimeZone, ...UsTimeZone[]];

export interface CivilDate {
  year: number;
  /** 1–12 */
  month: number;
  day: number;
}

// ── Civil-date arithmetic (UTC-noon based, immune to local DST) ─────────

function toUtcNoon(d: CivilDate): Date {
  return new Date(Date.UTC(d.year, d.month - 1, d.day, 12));
}

function fromUtc(d: Date): CivilDate {
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}

export function addDays(d: CivilDate, days: number): CivilDate {
  const t = toUtcNoon(d);
  t.setUTCDate(t.getUTCDate() + days);
  return fromUtc(t);
}

/** 0 = Sunday … 6 = Saturday */
export function weekdayOf(d: CivilDate): number {
  return toUtcNoon(d).getUTCDay();
}

/** e.g. 4th Thursday of November: nthWeekdayOfMonth(y, 11, 4, 4). */
export function nthWeekdayOfMonth(year: number, month: number, weekday: number, n: number): CivilDate {
  const first = { year, month, day: 1 };
  const offset = (weekday - weekdayOf(first) + 7) % 7;
  return { year, month, day: 1 + offset + (n - 1) * 7 };
}

export function lastWeekdayOfMonth(year: number, month: number, weekday: number): CivilDate {
  const lastDay = new Date(Date.UTC(year, month, 0, 12)).getUTCDate();
  const last = { year, month, day: lastDay };
  const back = (weekdayOf(last) - weekday + 7) % 7;
  return { year, month, day: lastDay - back };
}

/** Western (Gregorian) Easter Sunday — Anonymous Gregorian / Meeus-Jones-Butcher. */
export function easterSunday(year: number): CivilDate {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { year, month, day };
}

export function compareCivil(a: CivilDate, b: CivilDate): number {
  return a.year - b.year || a.month - b.month || a.day - b.day;
}

export function civilToIsoDate(d: CivilDate): string {
  return `${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}`;
}

// ── Time-zone conversion ────────────────────────────────────────────────

const formatterCache = new Map<string, Intl.DateTimeFormat>();

function zoneFormatter(timeZone: string): Intl.DateTimeFormat {
  let f = formatterCache.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    formatterCache.set(timeZone, f);
  }
  return f;
}

function zonedParts(instant: Date, timeZone: string) {
  const parts = zoneFormatter(timeZone).formatToParts(instant);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour') % 24,
    minute: get('minute'),
    second: get('second'),
  };
}

/** Offset of `timeZone` from UTC at `instant`, in ms (e.g. −5h for CDT). */
export function zoneOffsetMs(instant: Date, timeZone: string): number {
  const p = zonedParts(instant, timeZone);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asUtc - Math.floor(instant.getTime() / 1000) * 1000;
}

/**
 * The UTC instant at which the wall clock in `timeZone` reads the given
 * date and time. Iterates on the offset so it is correct on both sides of
 * a DST switch (US transitions happen at 02:00, so the 00:00 and 23:59
 * boundaries campaigns use always exist exactly once).
 */
export function zonedTimeToUtc(
  date: CivilDate,
  timeZone: string,
  hour = 0,
  minute = 0,
  second = 0,
  ms = 0
): Date {
  const wall = Date.UTC(date.year, date.month - 1, date.day, hour, minute, second, ms);
  let guess = wall;
  for (let i = 0; i < 3; i++) {
    const next = wall - zoneOffsetMs(new Date(guess), timeZone);
    if (next === guess) break;
    guess = next;
  }
  return new Date(guess);
}

/** The calendar date `instant` falls on in `timeZone`. */
export function civilDateInZone(instant: Date, timeZone: string): CivilDate {
  const p = zonedParts(instant, timeZone);
  return { year: p.year, month: p.month, day: p.day };
}

// ── Event catalog ───────────────────────────────────────────────────────

export type UsEventKey =
  | 'NEW_YEAR'
  | 'VALENTINES_DAY'
  | 'PRESIDENTS_DAY'
  | 'ST_PATRICKS_DAY'
  | 'EASTER'
  | 'MOTHERS_DAY'
  | 'MEMORIAL_DAY'
  | 'FATHERS_DAY'
  | 'INDEPENDENCE_DAY'
  | 'BACK_TO_SCHOOL'
  | 'LABOR_DAY'
  | 'HALLOWEEN'
  | 'THANKSGIVING'
  | 'BLACK_FRIDAY'
  | 'CYBER_MONDAY'
  | 'CHRISTMAS';

export interface UsEventDefinition {
  key: UsEventKey;
  name: string;
  theme: PromoBannerThemeId;
  /** 'fixed' = same calendar date every year; 'floating' = rule-based. */
  kind: 'fixed' | 'floating' | 'season';
  /** Human-readable rule shown in the admin catalog. */
  rule: string;
  date: (year: number) => CivilDate;
  defaultEnabled: boolean;
  /** Only consulted when the overlap rule is "priority". */
  defaultPriority: number;
  // Offer-neutral default copy: it promises only what the site already
  // offers (free strategy call, free mockup, response in 1 business day),
  // never a discount nobody approved. Admins can edit any campaign.
  copy: { title: string; message: string; ctaText: string; ctaLink: string };
}

const thanksgiving = (year: number) => nthWeekdayOfMonth(year, 11, 4, 4);

export const US_EVENTS: UsEventDefinition[] = [
  {
    key: 'NEW_YEAR',
    name: "New Year's Day",
    theme: 'NEW_YEAR',
    kind: 'fixed',
    rule: 'January 1',
    date: (y) => ({ year: y, month: 1, day: 1 }),
    defaultEnabled: true,
    defaultPriority: 20,
    copy: {
      title: 'New year, new website',
      message: 'Start the year with a site built to bring in leads. Book a free strategy call.',
      ctaText: 'Book a call',
      ctaLink: '/contact',
    },
  },
  {
    key: 'VALENTINES_DAY',
    name: "Valentine's Day",
    theme: 'VALENTINES',
    kind: 'fixed',
    rule: 'February 14',
    date: (y) => ({ year: y, month: 2, day: 14 }),
    defaultEnabled: true,
    defaultPriority: 10,
    copy: {
      title: 'A website your customers will love',
      message: "Get your Valentine's Day promotions live on a site that converts. Request a free mockup.",
      ctaText: 'Get a free mockup',
      ctaLink: '/mockup',
    },
  },
  {
    key: 'PRESIDENTS_DAY',
    name: "Presidents' Day",
    theme: 'PATRIOTIC',
    kind: 'floating',
    rule: 'Third Monday of February',
    date: (y) => nthWeekdayOfMonth(y, 2, 1, 3),
    defaultEnabled: false,
    defaultPriority: 5,
    copy: {
      title: "Presidents' Day planning",
      message: 'Line up your spring campaigns with a website built for conversions. Talk to our team.',
      ctaText: 'Contact us',
      ctaLink: '/contact',
    },
  },
  {
    key: 'ST_PATRICKS_DAY',
    name: "St. Patrick's Day",
    theme: 'ST_PATRICKS',
    kind: 'fixed',
    rule: 'March 17',
    date: (y) => ({ year: y, month: 3, day: 17 }),
    defaultEnabled: true,
    defaultPriority: 10,
    copy: {
      title: 'Make your own luck online',
      message: "Turn St. Patrick's Day traffic into customers with a faster, sharper website. Book a free strategy call.",
      ctaText: 'Book a call',
      ctaLink: '/contact',
    },
  },
  {
    key: 'EASTER',
    name: 'Easter',
    theme: 'EASTER',
    kind: 'floating',
    rule: 'Western Easter Sunday (computed each year)',
    date: easterSunday,
    defaultEnabled: true,
    defaultPriority: 10,
    copy: {
      title: 'Fresh for spring',
      message: 'Refresh your website before the Easter rush. Request a free website mockup.',
      ctaText: 'Get a free mockup',
      ctaLink: '/mockup',
    },
  },
  {
    key: 'MOTHERS_DAY',
    name: "Mother's Day",
    theme: 'MOTHERS_DAY',
    kind: 'floating',
    rule: 'Second Sunday of May',
    date: (y) => nthWeekdayOfMonth(y, 5, 0, 2),
    defaultEnabled: true,
    defaultPriority: 10,
    copy: {
      title: "Ready for Mother's Day shoppers?",
      message: 'Make sure your website is ready for gift-season traffic. Talk to our team — we reply within one business day.',
      ctaText: 'Contact us',
      ctaLink: '/contact',
    },
  },
  {
    key: 'MEMORIAL_DAY',
    name: 'Memorial Day',
    theme: 'PATRIOTIC',
    kind: 'floating',
    rule: 'Last Monday of May',
    date: (y) => lastWeekdayOfMonth(y, 5, 1),
    defaultEnabled: false,
    defaultPriority: 5,
    copy: {
      title: 'Get summer-ready',
      message: 'Plan your summer campaigns on a website built to convert. Book a free strategy call.',
      ctaText: 'Book a call',
      ctaLink: '/contact',
    },
  },
  {
    key: 'FATHERS_DAY',
    name: "Father's Day",
    theme: 'FATHERS_DAY',
    kind: 'floating',
    rule: 'Third Sunday of June',
    date: (y) => nthWeekdayOfMonth(y, 6, 0, 3),
    defaultEnabled: true,
    defaultPriority: 10,
    copy: {
      title: "Ready for Father's Day shoppers?",
      message: 'Get your promotions in front of more customers with a faster website. Request a free mockup.',
      ctaText: 'Get a free mockup',
      ctaLink: '/mockup',
    },
  },
  {
    key: 'INDEPENDENCE_DAY',
    name: 'Independence Day',
    theme: 'JULY_FOURTH',
    kind: 'fixed',
    rule: 'July 4',
    date: (y) => ({ year: y, month: 7, day: 4 }),
    defaultEnabled: true,
    defaultPriority: 10,
    copy: {
      title: 'Celebrate the Fourth with a site that performs',
      message: "Make this summer's traffic count. Book a free strategy call.",
      ctaText: 'Book a call',
      ctaLink: '/contact',
    },
  },
  {
    key: 'BACK_TO_SCHOOL',
    name: 'Back-to-school season',
    theme: 'BACK_TO_SCHOOL',
    kind: 'season',
    rule: 'Season anchored on August 15 (peak back-to-school shopping)',
    date: (y) => ({ year: y, month: 8, day: 15 }),
    defaultEnabled: true,
    defaultPriority: 10,
    copy: {
      title: 'Back-to-school season is here',
      message: "Get your website ready for the season's busiest shoppers. Talk to our team.",
      ctaText: 'Contact us',
      ctaLink: '/contact',
    },
  },
  {
    key: 'LABOR_DAY',
    name: 'Labor Day',
    theme: 'PATRIOTIC',
    kind: 'floating',
    rule: 'First Monday of September',
    date: (y) => nthWeekdayOfMonth(y, 9, 1, 1),
    defaultEnabled: false,
    defaultPriority: 5,
    copy: {
      title: 'Finish the year strong',
      message: 'Plan your Q4 website and marketing push now. Book a free strategy call.',
      ctaText: 'Book a call',
      ctaLink: '/contact',
    },
  },
  {
    key: 'HALLOWEEN',
    name: 'Halloween',
    theme: 'HALLOWEEN',
    kind: 'fixed',
    rule: 'October 31',
    date: (y) => ({ year: y, month: 10, day: 31 }),
    defaultEnabled: true,
    defaultPriority: 10,
    copy: {
      title: 'No scary websites this Halloween',
      message: "Slow, outdated site? Let's fix it. Request a free website mockup.",
      ctaText: 'Get a free mockup',
      ctaLink: '/mockup',
    },
  },
  {
    key: 'THANKSGIVING',
    name: 'Thanksgiving',
    theme: 'THANKSGIVING',
    kind: 'floating',
    rule: 'Fourth Thursday of November',
    date: thanksgiving,
    defaultEnabled: true,
    defaultPriority: 15,
    copy: {
      title: 'Thankful for growing businesses',
      message: 'Get your website ready for the holiday season. Book a free strategy call.',
      ctaText: 'Book a call',
      ctaLink: '/contact',
    },
  },
  {
    key: 'BLACK_FRIDAY',
    name: 'Black Friday',
    theme: 'BLACK_FRIDAY',
    kind: 'floating',
    rule: 'Day after Thanksgiving',
    date: (y) => addDays(thanksgiving(y), 1),
    defaultEnabled: true,
    defaultPriority: 30,
    copy: {
      title: 'Is your site ready for Black Friday?',
      message: 'Speed and checkout issues cost sales on the biggest shopping day of the year. Talk to our team.',
      ctaText: 'Contact us',
      ctaLink: '/contact',
    },
  },
  {
    key: 'CYBER_MONDAY',
    name: 'Cyber Monday',
    theme: 'CYBER_MONDAY',
    kind: 'floating',
    rule: 'Monday after Thanksgiving',
    date: (y) => addDays(thanksgiving(y), 4),
    defaultEnabled: true,
    defaultPriority: 25,
    copy: {
      title: 'Cyber Monday traffic is coming',
      message: 'Make sure your online store can handle it. Book a free strategy call.',
      ctaText: 'Book a call',
      ctaLink: '/contact',
    },
  },
  {
    key: 'CHRISTMAS',
    name: 'Christmas',
    theme: 'CHRISTMAS',
    kind: 'fixed',
    rule: 'December 25',
    date: (y) => ({ year: y, month: 12, day: 25 }),
    defaultEnabled: true,
    defaultPriority: 20,
    copy: {
      title: 'Wrap up the year with a better website',
      message: 'Plan your new website for the new year. Request a free mockup today.',
      ctaText: 'Get a free mockup',
      ctaLink: '/mockup',
    },
  },
];

export const US_EVENT_MAP: Record<UsEventKey, UsEventDefinition> = Object.fromEntries(
  US_EVENTS.map((e) => [e.key, e])
) as Record<UsEventKey, UsEventDefinition>;

export function isUsEventKey(value: unknown): value is UsEventKey {
  return typeof value === 'string' && value in US_EVENT_MAP;
}

// ── Campaign windows ────────────────────────────────────────────────────

export interface CampaignWindow {
  eventKey: UsEventKey;
  eventYear: number;
  eventDate: CivilDate;
  startDate: CivilDate;
  /** 00:00:00.000 local time on (event date − leadDays). */
  start: Date;
  /** 23:59:59.999 local time on the event date — expires after the event. */
  end: Date;
  /** Noon local on the event date — a stable instant to store as eventDate. */
  eventInstant: Date;
}

export function computeCampaignWindow(
  def: UsEventDefinition,
  eventYear: number,
  leadDays: number,
  timeZone: string
): CampaignWindow {
  const eventDate = def.date(eventYear);
  const startDate = addDays(eventDate, -leadDays);
  return {
    eventKey: def.key,
    eventYear,
    eventDate,
    startDate,
    start: zonedTimeToUtc(startDate, timeZone, 0, 0, 0, 0),
    end: zonedTimeToUtc(eventDate, timeZone, 23, 59, 59, 999),
    eventInstant: zonedTimeToUtc(eventDate, timeZone, 12, 0, 0, 0),
  };
}

/**
 * Every campaign window for `def` that hasn't ended yet and starts within
 * `horizonDays` of `now`. Looks at this year and the next two, so January
 * events are found in December and a new calendar year needs no action.
 */
export function upcomingWindows(
  def: UsEventDefinition,
  now: Date,
  leadDays: number,
  timeZone: string,
  horizonDays = 400
): CampaignWindow[] {
  const thisYear = civilDateInZone(now, timeZone).year;
  const horizon = now.getTime() + horizonDays * 24 * 60 * 60 * 1000;
  const windows: CampaignWindow[] = [];
  for (const year of [thisYear, thisYear + 1, thisYear + 2]) {
    const w = computeCampaignWindow(def, year, leadDays, timeZone);
    if (w.end.getTime() < now.getTime()) continue; // never schedule the past
    if (w.start.getTime() > horizon) continue;
    windows.push(w);
  }
  return windows;
}
