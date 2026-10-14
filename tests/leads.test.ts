import { test } from 'node:test';
import assert from 'node:assert/strict';
import { describeLeadPayload, formatLeadForClipboard, type LeadLike } from '@/lib/leads';
import { buildSearchText, submissionHash } from '@/lib/server/leads';

const mockup: LeadLike = {
  id: 'lead_123',
  type: 'MOCKUP',
  name: 'Jordan Smith',
  email: 'jordan@example.com',
  phone: '+1 555 0100',
  status: 'contacted',
  createdAt: '2026-10-08T22:16:34.000Z',
  followUpAt: '2026-10-15T15:00:00.000Z',
  assignedTo: { id: 'emp_1', name: 'Ayesha Khan' },
  payload: {
    fullName: 'Jordan Smith',
    name: 'Jordan Smith',
    email: 'jordan@example.com',
    phone: '+1 555 0100',
    businessDescription: 'Family-run plumbing company in Dallas.\nTwo vans, 24/7 emergency service.',
    websitePurpose: ['Generate leads', 'Show services'],
    pagesNeeded: ['Home', 'Services', 'Contact'],
    designStyle: 'Modern',
    existingWebsite: '',
    serviceType: 'Free Mockup Request',
    customQuestion: 'Prefers calls after 5pm',
    event_id: 'evt_abc',
    fbp: 'fb.1.123',
    fbc: 'fb.1.456',
    client_ip_address: '203.0.113.9',
    client_user_agent: 'Mozilla/5.0',
    event_source_url: 'https://vareweb.com/mockup',
  },
};

test('copy details: every submitted field, labeled, in the requested layout', () => {
  const text = formatLeadForClipboard(mockup);
  const lines = text.split('\n');
  assert.equal(lines[0], 'Lead Details');
  assert.ok(text.includes('Full Name: Jordan Smith'));
  assert.ok(text.includes('Email: jordan@example.com'));
  assert.ok(text.includes('Phone: +1 555 0100'));
  assert.ok(text.includes('Inquiry Type: Free mockup request'), text);
  assert.ok(text.includes('Status: Contacted'));
  assert.ok(text.includes('Assigned To: Ayesha Khan'));
  assert.ok(text.includes('Additional Form Fields:'));
  assert.ok(text.includes('Website Purpose: Generate leads, Show services'));
  assert.ok(text.includes('Pages Needed: Home, Services, Contact'));
  assert.ok(text.includes('Custom Question: Prefers calls after 5pm'), 'unknown custom fields are included');
  assert.ok(text.includes('Submitted From: https://vareweb.com/mockup'));
  assert.ok(text.includes('Lead ID: lead_123'));
});

test('copy details: multiline values stay readable', () => {
  const text = formatLeadForClipboard(mockup);
  assert.ok(text.includes('Business Description: Family-run plumbing company in Dallas.\n  Two vans, 24/7 emergency service.'));
});

test('copy details: tracking identifiers, IP and user agent are never copied', () => {
  const text = formatLeadForClipboard(mockup);
  for (const secret of ['evt_abc', 'fb.1.123', 'fb.1.456', '203.0.113.9', 'Mozilla/5.0']) {
    assert.equal(text.includes(secret), false, `${secret} leaked into the clipboard text`);
  }
});

test('copy details: empty values are handled and message gets its own section', () => {
  const contact: LeadLike = {
    id: 'lead_2',
    type: 'CONTACT',
    name: 'Sam',
    email: 'sam@example.com',
    phone: null,
    status: 'new',
    createdAt: '2026-10-10T10:00:00.000Z',
    payload: { name: 'Sam', email: 'sam@example.com', phone: '', company: '', serviceType: 'Web Design', message: 'Line one\nLine two\n\nCurrent Website: example.com' },
  };
  const text = formatLeadForClipboard(contact);
  assert.ok(text.includes('Phone: —'));
  assert.equal(text.includes('Company:'), false, 'empty company is omitted');
  assert.ok(text.includes('Inquiry Type: Contact form — Web Design'));
  assert.ok(text.includes('\nMessage:\nLine one\nLine two\n\nCurrent Website: example.com'));
  const { fields, messages } = describeLeadPayload(contact);
  assert.deepEqual(fields.map((f) => f.key), ['serviceType']);
  assert.deepEqual(messages.map((m) => m.key), ['message']);
});

test('dedupe hash ignores tracking ids but not answers', () => {
  const a = submissionHash('CONTACT', 'Sam@Example.com ', { name: 'Sam', message: 'Hi', event_id: 'e1', fbp: 'x' });
  const b = submissionHash('CONTACT', 'sam@example.com', { message: 'Hi', name: 'Sam', event_id: 'e2', event_source_url: 'https://x' });
  const c = submissionHash('CONTACT', 'sam@example.com', { name: 'Sam', message: 'Hello' });
  const d = submissionHash('NEWSLETTER', 'sam@example.com', { name: 'Sam', message: 'Hi' });
  assert.equal(a, b, 'double-click with fresh tracking ids is the same submission');
  assert.notEqual(a, c, 'different answers are a different submission');
  assert.notEqual(a, d, 'different form is a different submission');
});

test('search text covers contact details and free text, lowercased', () => {
  const text = buildSearchText({ name: 'Jordan Smith', email: 'Jordan@Example.com', phone: null, payload: mockup.payload });
  assert.ok(text.includes('jordan smith'));
  assert.ok(text.includes('jordan@example.com'));
  assert.ok(text.includes('plumbing'));
  assert.equal(text, text.toLowerCase());
});
