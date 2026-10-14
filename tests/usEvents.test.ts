import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  US_EVENT_MAP,
  addDays,
  civilDateInZone,
  civilToIsoDate,
  computeCampaignWindow,
  easterSunday,
  upcomingWindows,
  zonedTimeToUtc,
  type UsEventKey,
} from '@/lib/promo/usEvents';

const iso = (key: UsEventKey, year: number) => civilToIsoDate(US_EVENT_MAP[key].date(year));

test('fixed-date events', () => {
  assert.equal(iso('VALENTINES_DAY', 2027), '2027-02-14');
  assert.equal(iso('ST_PATRICKS_DAY', 2027), '2027-03-17');
  assert.equal(iso('INDEPENDENCE_DAY', 2027), '2027-07-04');
  assert.equal(iso('HALLOWEEN', 2026), '2026-10-31');
  assert.equal(iso('CHRISTMAS', 2026), '2026-12-25');
  assert.equal(iso('NEW_YEAR', 2027), '2027-01-01');
});

test('Easter (Gregorian computus) against known dates', () => {
  const known: Record<number, string> = {
    2000: '2000-04-23',
    2019: '2019-04-21',
    2024: '2024-03-31',
    2025: '2025-04-20',
    2026: '2026-04-05',
    2027: '2027-03-28',
    2028: '2028-04-16',
    2029: '2029-04-01',
    2030: '2030-04-21',
  };
  for (const [year, expected] of Object.entries(known)) {
    assert.equal(civilToIsoDate(easterSunday(Number(year))), expected, `Easter ${year}`);
  }
});

test('floating holidays follow their weekday rules', () => {
  // Thanksgiving = 4th Thursday of November
  assert.equal(iso('THANKSGIVING', 2025), '2025-11-27');
  assert.equal(iso('THANKSGIVING', 2026), '2026-11-26');
  assert.equal(iso('THANKSGIVING', 2027), '2027-11-25');
  assert.equal(iso('BLACK_FRIDAY', 2026), '2026-11-27');
  assert.equal(iso('CYBER_MONDAY', 2026), '2026-11-30');
  assert.equal(iso('CYBER_MONDAY', 2027), '2027-11-29');
  // Mother's Day = 2nd Sunday of May, Father's Day = 3rd Sunday of June
  assert.equal(iso('MOTHERS_DAY', 2026), '2026-05-10');
  assert.equal(iso('MOTHERS_DAY', 2027), '2027-05-09');
  assert.equal(iso('FATHERS_DAY', 2026), '2026-06-21');
  assert.equal(iso('FATHERS_DAY', 2027), '2027-06-20');
  // Memorial Day = last Monday of May, Labor Day = 1st Monday of September
  assert.equal(iso('MEMORIAL_DAY', 2026), '2026-05-25');
  assert.equal(iso('MEMORIAL_DAY', 2027), '2027-05-31');
  assert.equal(iso('LABOR_DAY', 2026), '2026-09-07');
  assert.equal(iso('PRESIDENTS_DAY', 2027), '2027-02-15');
});

test('default 20-day lead time: Valentine’s Day campaign starts January 25', () => {
  const w = computeCampaignWindow(US_EVENT_MAP.VALENTINES_DAY, 2027, 20, 'America/Chicago');
  assert.equal(civilToIsoDate(w.startDate), '2027-01-25');
  // Midnight CST (UTC-6) on Jan 25 and 23:59:59.999 CST on Feb 14.
  assert.equal(w.start.toISOString(), '2027-01-25T06:00:00.000Z');
  assert.equal(w.end.toISOString(), '2027-02-15T05:59:59.999Z');
});

test('campaign boundaries are DST-correct', () => {
  // Easter 2027 (Mar 28) is after DST starts (Mar 14) but its campaign
  // starts Mar 8, before the switch: start in EST (UTC-5), end in EDT (UTC-4).
  const w = computeCampaignWindow(US_EVENT_MAP.EASTER, 2027, 20, 'America/New_York');
  assert.equal(w.start.toISOString(), '2027-03-08T05:00:00.000Z');
  assert.equal(w.end.toISOString(), '2027-03-29T03:59:59.999Z');

  // Thanksgiving 2026 campaign starts Nov 6 (after DST ends Nov 1): PST.
  const t = computeCampaignWindow(US_EVENT_MAP.THANKSGIVING, 2026, 20, 'America/Los_Angeles');
  assert.equal(t.start.toISOString(), '2026-11-06T08:00:00.000Z');

  // Arizona never observes DST: always UTC-7.
  const az = computeCampaignWindow(US_EVENT_MAP.INDEPENDENCE_DAY, 2027, 20, 'America/Phoenix');
  assert.equal(az.start.toISOString(), '2027-06-14T07:00:00.000Z');
});

test('zonedTimeToUtc round-trips across DST transition days', () => {
  for (const zone of ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'Pacific/Honolulu']) {
    for (const day of ['2026-03-08', '2026-11-01', '2027-03-14', '2027-11-07']) {
      const [y, m, d] = day.split('-').map(Number);
      const midnight = zonedTimeToUtc({ year: y, month: m, day: d }, zone);
      assert.equal(civilToIsoDate(civilDateInZone(midnight, zone)), day, `${zone} ${day} midnight`);
      const late = zonedTimeToUtc({ year: y, month: m, day: d }, zone, 23, 59, 59, 999);
      assert.equal(civilToIsoDate(civilDateInZone(late, zone)), day, `${zone} ${day} 23:59`);
    }
  }
});

test('upcomingWindows never returns a campaign that already ended', () => {
  const now = new Date('2026-11-27T18:00:00Z'); // Black Friday 2026, midday Central
  const tg = upcomingWindows(US_EVENT_MAP.THANKSGIVING, now, 20, 'America/Chicago');
  assert.ok(tg.every((w) => w.end > now));
  assert.equal(tg[0].eventYear, 2027, 'Thanksgiving 2026 is over, next is 2027');

  const bf = upcomingWindows(US_EVENT_MAP.BLACK_FRIDAY, now, 20, 'America/Chicago');
  assert.equal(bf[0].eventYear, 2026, 'Black Friday 2026 is still running');
  assert.ok(bf[0].start <= now && bf[0].end > now);
});

test('year rollover: in December the New Year campaign for next January is found', () => {
  const now = new Date('2026-12-20T12:00:00Z');
  const ny = upcomingWindows(US_EVENT_MAP.NEW_YEAR, now, 20, 'America/Chicago');
  assert.equal(ny[0].eventYear, 2027);
  assert.equal(civilToIsoDate(ny[0].startDate), '2026-12-12');
  assert.ok(ny[0].start <= now, 'already running on Dec 20');
});

test('addDays crosses month and leap-year boundaries', () => {
  assert.equal(civilToIsoDate(addDays({ year: 2028, month: 3, day: 1 }, -1)), '2028-02-29');
  assert.equal(civilToIsoDate(addDays({ year: 2027, month: 1, day: 1 }, -20)), '2026-12-12');
});
