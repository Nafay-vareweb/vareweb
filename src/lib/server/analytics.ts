import { addDays, civilDateInZone, civilToIsoDate, compareCivil, weekdayOf, zonedTimeToUtc, type CivilDate } from '@/lib/promo/usEvents';

// Time-bucketing for dashboard charts, in the viewer's own time zone so a
// lead submitted at 11pm lands on the day the viewer would call "today".

export type BucketUnit = 'day' | 'week' | 'month';

export interface Bucket {
  key: string; // ISO date of the bucket's first day
  label: string;
  start: Date; // UTC instant of the bucket's first moment
}

export function isValidTimeZone(tz: string | undefined | null): tz is string {
  if (!tz) return false;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

export function chooseUnit(from: Date, to: Date): BucketUnit {
  const days = (to.getTime() - from.getTime()) / 86_400_000;
  if (days <= 45) return 'day';
  if (days <= 200) return 'week';
  return 'month';
}

function bucketStartCivil(d: CivilDate, unit: BucketUnit): CivilDate {
  if (unit === 'day') return d;
  if (unit === 'week') return addDays(d, -((weekdayOf(d) + 6) % 7)); // Monday
  return { year: d.year, month: d.month, day: 1 };
}

function nextBucket(d: CivilDate, unit: BucketUnit): CivilDate {
  if (unit === 'day') return addDays(d, 1);
  if (unit === 'week') return addDays(d, 7);
  return d.month === 12 ? { year: d.year + 1, month: 1, day: 1 } : { year: d.year, month: d.month + 1, day: 1 };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function labelFor(d: CivilDate, unit: BucketUnit, spansYears: boolean): string {
  if (unit === 'month') return spansYears ? `${MONTHS[d.month - 1]} ${String(d.year).slice(2)}` : MONTHS[d.month - 1];
  return `${MONTHS[d.month - 1]} ${d.day}`;
}

export function buildBuckets(from: Date, to: Date, timeZone: string, unit: BucketUnit): Bucket[] {
  const first = bucketStartCivil(civilDateInZone(from, timeZone), unit);
  const last = civilDateInZone(to, timeZone);
  const spansYears = first.year !== last.year;
  const buckets: Bucket[] = [];
  for (let d = first, guard = 0; compareCivil(d, last) <= 0 && guard < 400; d = nextBucket(d, unit), guard++) {
    buckets.push({ key: civilToIsoDate(d), label: labelFor(d, unit, spansYears), start: zonedTimeToUtc(d, timeZone) });
  }
  return buckets;
}

/** Maps an instant to the key of the bucket containing it. */
export function bucketKeyFor(instant: Date, timeZone: string, unit: BucketUnit): string {
  return civilToIsoDate(bucketStartCivil(civilDateInZone(instant, timeZone), unit));
}

/** Calendar month containing `now` in `timeZone`, as UTC instants. */
export function monthRange(now: Date, timeZone: string): { start: Date; end: Date; label: string; startCivil: CivilDate; endCivil: CivilDate } {
  const today = civilDateInZone(now, timeZone);
  const startCivil = { year: today.year, month: today.month, day: 1 };
  const next = today.month === 12 ? { year: today.year + 1, month: 1, day: 1 } : { year: today.year, month: today.month + 1, day: 1 };
  const endCivil = addDays(next, -1);
  return {
    start: zonedTimeToUtc(startCivil, timeZone),
    end: new Date(zonedTimeToUtc(next, timeZone).getTime() - 1),
    label: `${MONTHS[today.month - 1]} ${today.year}`,
    startCivil,
    endCivil,
  };
}
