import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaignStatus, isEligibleNow, pickLiveBanner, type SelectableBanner } from '@/lib/promo/selection';

const now = new Date('2026-11-20T12:00:00Z');
const b = (over: Partial<SelectableBanner> & { id: string }): SelectableBanner => ({
  isActive: true,
  startDate: null,
  endDate: null,
  priority: 0,
  source: 'AUTO',
  createdAt: '2026-10-01T00:00:00Z',
  deletedAt: null,
  ...over,
});

const thanksgiving = b({ id: 'tg', startDate: '2026-11-06T06:00:00Z', endDate: '2026-11-27T05:59:59Z', priority: 15 });
const blackFriday = b({ id: 'bf', startDate: '2026-11-07T06:00:00Z', endDate: '2026-11-28T05:59:59Z', priority: 30 });
const cyberMonday = b({ id: 'cm', startDate: '2026-11-10T06:00:00Z', endDate: '2026-12-01T05:59:59Z', priority: 25 });

test('nearest-event rule hands overlapping holidays off in calendar order', () => {
  const settings = { overlapStrategy: 'NEAREST_EVENT' as const, manualOverridesAuto: true };
  assert.equal(pickLiveBanner([cyberMonday, blackFriday, thanksgiving], now, settings)?.id, 'tg');
  assert.equal(pickLiveBanner([cyberMonday, blackFriday, thanksgiving], new Date('2026-11-27T15:00:00Z'), settings)?.id, 'bf');
  assert.equal(pickLiveBanner([cyberMonday, blackFriday, thanksgiving], new Date('2026-11-29T15:00:00Z'), settings)?.id, 'cm');
});

test('priority rule picks the highest priority, ties go to the nearest event', () => {
  const settings = { overlapStrategy: 'PRIORITY' as const, manualOverridesAuto: true };
  assert.equal(pickLiveBanner([thanksgiving, blackFriday, cyberMonday], now, settings)?.id, 'bf');
  const tie = b({ id: 'tie', startDate: '2026-11-01T00:00:00Z', endDate: '2026-11-26T00:00:00Z', priority: 30 });
  assert.equal(pickLiveBanner([blackFriday, tie], now, settings)?.id, 'tie');
});

test('manual banners override automatic ones unless that setting is off', () => {
  const manual = b({ id: 'manual', source: 'MANUAL', priority: 0, startDate: null, endDate: null });
  assert.equal(pickLiveBanner([thanksgiving, manual], now, { overlapStrategy: 'NEAREST_EVENT', manualOverridesAuto: true })?.id, 'manual');
  assert.equal(pickLiveBanner([thanksgiving, manual], now, { overlapStrategy: 'NEAREST_EVENT', manualOverridesAuto: false })?.id, 'tg');
});

test('manual vs manual keeps the original rule: priority, then newest', () => {
  const settings = { overlapStrategy: 'NEAREST_EVENT' as const, manualOverridesAuto: true };
  const older = b({ id: 'older', source: 'MANUAL', priority: 1, createdAt: '2026-01-01T00:00:00Z' });
  const newer = b({ id: 'newer', source: 'MANUAL', priority: 1, createdAt: '2026-06-01T00:00:00Z' });
  const high = b({ id: 'high', source: 'MANUAL', priority: 5, createdAt: '2025-01-01T00:00:00Z' });
  assert.equal(pickLiveBanner([older, newer], now, settings)?.id, 'newer');
  assert.equal(pickLiveBanner([older, newer, high], now, settings)?.id, 'high');
});

test('paused, deleted, future and expired banners are never eligible', () => {
  assert.equal(isEligibleNow(b({ id: 'p', isActive: false }), now), false);
  assert.equal(isEligibleNow(b({ id: 'd', deletedAt: '2026-11-01T00:00:00Z' }), now), false);
  assert.equal(isEligibleNow(b({ id: 'f', startDate: '2026-12-01T00:00:00Z' }), now), false);
  assert.equal(isEligibleNow(b({ id: 'e', endDate: '2026-11-19T00:00:00Z' }), now), false);
  assert.equal(pickLiveBanner([b({ id: 'e', endDate: '2026-11-19T00:00:00Z' })], now, { overlapStrategy: 'NEAREST_EVENT', manualOverridesAuto: true }), null);
});

test('campaign status labels', () => {
  assert.equal(campaignStatus(thanksgiving, now, 'tg'), 'live');
  assert.equal(campaignStatus(blackFriday, now, 'tg'), 'queued');
  assert.equal(campaignStatus(b({ id: 's', startDate: '2026-12-05T00:00:00Z' }), now, null), 'scheduled');
  assert.equal(campaignStatus(b({ id: 'x', isActive: false }), now, null), 'paused');
  assert.equal(campaignStatus(b({ id: 'c', endDate: '2026-11-01T00:00:00Z' }), now, null), 'completed');
});
