import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseSettingPatch, promoAutomationSchema } from '@/lib/server/settings';

test('a partial settings update keeps ONLY the fields that were sent', () => {
  // Regression: zod 4's .partial() filled defaults for missing fields, so
  // changing the lead time silently switched automation back off.
  const r = parseSettingPatch('promo.automation', { leadDays: 25 });
  assert.ok(r.ok);
  if (r.ok) assert.deepEqual(r.patch, { leadDays: 25 });
});

test('patch fields are validated individually', () => {
  const bad = parseSettingPatch('promo.automation', { leadDays: 0 });
  assert.equal(bad.ok, false);
  const badZone = parseSettingPatch('promo.automation', { timeZone: 'Europe/London' });
  assert.equal(badZone.ok, false, 'only US time zones are accepted');
  const unknown = parseSettingPatch('promo.automation', { nope: true, enabled: true });
  assert.ok(unknown.ok);
  if (unknown.ok) assert.deepEqual(unknown.patch, { enabled: true });
  assert.equal(parseSettingPatch('email', null).ok, false);
  assert.equal(parseSettingPatch('email', { replyTo: 'not-an-email' }).ok, false);
});

test('automation is off by default with a 20-day lead time', () => {
  const defaults = promoAutomationSchema.parse({});
  assert.equal(defaults.enabled, false);
  assert.equal(defaults.leadDays, 20);
  assert.equal(defaults.timeZone, 'America/Chicago');
  assert.equal(defaults.overlapStrategy, 'NEAREST_EVENT');
});
