import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emailSettingsSchema } from '@/lib/server/settings';
import {
  AUTO_REPLY_TEMPLATE_KEYS,
  TEMPLATE_DEFINITIONS,
  firstNameOf,
  renderAutoReply,
  safeInline,
  templateKeyForLead,
  templateVarsForLead,
} from '@/lib/server/email/templates';
import { renderTemplateBody, validateTemplate, interpolate } from '@/lib/server/email/templateEngine';
import { classifySendError } from '@/lib/server/email/outbox';
import { headerSafe, isSingleSafeAddress } from '@/lib/server/email/transport';
import { renderInternalLeadEmail } from '@/lib/server/email/internal';
import { DISCOUNT_SERVICE_TYPE } from '@/lib/forms';

const settings = emailSettingsSchema.parse({});

test('every form maps to its own template', () => {
  assert.equal(templateKeyForLead('CONTACT', { serviceType: 'Web Design' }), 'contact.general');
  assert.equal(templateKeyForLead('CONTACT', { selectedPackage: 'Growth', selectedPrice: '$999' }), 'contact.quote');
  assert.equal(templateKeyForLead('CONTACT', { serviceType: DISCOUNT_SERVICE_TYPE }), 'contact.discount');
  assert.equal(templateKeyForLead('APPOINTMENT', {}), 'appointment');
  assert.equal(templateKeyForLead('NEWSLETTER', {}), 'newsletter');
  assert.equal(templateKeyForLead('MOCKUP', {}), 'mockup');
  assert.equal(templateKeyForLead('CAREER', {}), 'career');
});

test('templates are genuinely different per form (subject, heading, body, CTA)', () => {
  const subjects = new Set(AUTO_REPLY_TEMPLATE_KEYS.map((k) => TEMPLATE_DEFINITIONS[k].defaults.subject));
  const headings = new Set(AUTO_REPLY_TEMPLATE_KEYS.map((k) => TEMPLATE_DEFINITIONS[k].defaults.heading));
  const bodies = new Set(AUTO_REPLY_TEMPLATE_KEYS.map((k) => TEMPLATE_DEFINITIONS[k].defaults.body));
  assert.equal(subjects.size, AUTO_REPLY_TEMPLATE_KEYS.length);
  assert.equal(headings.size, AUTO_REPLY_TEMPLATE_KEYS.length);
  assert.equal(bodies.size, AUTO_REPLY_TEMPLATE_KEYS.length);
});

test('every default template validates against its own variable list', () => {
  for (const key of AUTO_REPLY_TEMPLATE_KEYS) {
    const def = TEMPLATE_DEFINITIONS[key];
    const allowed = def.variables.map((v) => v.name);
    for (const field of Object.values(def.defaults)) {
      assert.deepEqual(validateTemplate(field, allowed), [], `${key}: ${field.slice(0, 40)}`);
    }
  }
});

test('appointment email: personalized, formatted date, conditional text, summary', () => {
  const vars = templateVarsForLead(
    { name: 'maria garcia', email: 'maria@example.com', payload: { preferredDate: '2026-10-15', preferredTime: '2:00 PM', serviceType: 'SEO Optimization' } },
    settings
  );
  const out = renderAutoReply(TEMPLATE_DEFINITIONS.appointment, TEMPLATE_DEFINITIONS.appointment.defaults, vars, settings);
  assert.equal(out.subject, "We've received your consultation request, Maria");
  assert.ok(out.text.includes('You asked for Thursday, October 15, 2026 at 2:00 PM.'));
  assert.ok(out.html.includes('Requested date'));
  assert.ok(out.html.includes('SEO Optimization'));
  assert.ok(out.text.includes('— The Vareweb team'));
});

test('missing optional values drop their conditional sentence cleanly', () => {
  const vars = templateVarsForLead({ name: 'Ali', email: 'ali@example.com', payload: {} }, settings);
  const out = renderAutoReply(TEMPLATE_DEFINITIONS.appointment, TEMPLATE_DEFINITIONS.appointment.defaults, vars, settings);
  assert.equal(out.text.includes('You asked for'), false);
  assert.ok(out.text.includes('Thanks for booking time with Vareweb. We'));
  const quote = renderAutoReply(TEMPLATE_DEFINITIONS['contact.quote'], TEMPLATE_DEFINITIONS['contact.quote'].defaults, vars, settings);
  assert.equal(quote.subject, 'Your quote request is in');
});

test('visitor input is escaped and never becomes markup or a link', () => {
  const vars = templateVarsForLead(
    {
      name: '<script>alert(1)</script> Bob',
      email: 'bob@example.com',
      payload: { serviceType: 'Visit https://spam.example now', company: '<b>ACME</b> www.bad.example' },
    },
    settings
  );
  assert.equal(vars.firstName, 'Scriptalertscript', 'first name keeps letters only');
  const out = renderAutoReply(TEMPLATE_DEFINITIONS['contact.general'], TEMPLATE_DEFINITIONS['contact.general'].defaults, vars, settings);
  assert.equal(out.html.includes('<script>'), false);
  assert.equal(out.html.includes('<b>ACME</b>'), false);
  assert.ok(out.html.includes('&lt;b&gt;ACME&lt;/b&gt;'));
  assert.equal(out.html.includes('spam.example'), false, 'URLs from visitors are stripped');
  assert.equal(out.html.includes('bad.example'), false);
});

test('first name handling', () => {
  assert.equal(firstNameOf('  jordan   smith '), 'Jordan');
  assert.equal(firstNameOf(''), 'there');
  assert.equal(firstNameOf(null), 'there');
  assert.equal(firstNameOf("O'Neil"), "O'Neil");
  assert.equal(firstNameOf('José María'), 'José');
});

test('safeInline strips links, control characters and caps length', () => {
  assert.equal(safeInline('hello\r\nworld'), 'hello world');
  assert.equal(safeInline('see http://x.example/a?b=c ok'), 'see ok');
  assert.equal(safeInline('a'.repeat(200), 10).length, 10);
});

test('template body syntax: paragraphs, lists, bold, nested conditionals', () => {
  const { html, text } = renderTemplateBody('Hi {{name}},\n\nSteps:\n- **One**\n- Two {{#x}}with {{x}}{{/x}}\n\n{{^y}}No y.{{/y}}', { name: 'A&B', x: '1', y: '' });
  assert.ok(html.includes('Hi A&amp;B,'));
  assert.ok(html.includes('<ul'));
  assert.ok(html.includes('<strong'));
  assert.ok(text.includes('- One'));
  assert.ok(text.includes('- Two with 1'));
  assert.ok(text.includes('No y.'));
  assert.equal(interpolate('{{#a}}{{#b}}both{{/b}}{{/a}}', { a: '1', b: '' }), '');
});

test('template validation catches unknown variables and unclosed sections', () => {
  assert.equal(validateTemplate('Hi {{firstNmae}}', ['firstName']).length, 1);
  assert.equal(validateTemplate('{{#firstName}}open', ['firstName']).length, 1);
  assert.deepEqual(validateTemplate('{{#firstName}}ok{{/firstName}}', ['firstName']), []);
});

test('header injection is neutralized', () => {
  assert.equal(headerSafe('Hello\r\nBcc: victim@example.com'), 'Hello Bcc: victim@example.com');
  assert.equal(isSingleSafeAddress('a@example.com'), true);
  assert.equal(isSingleSafeAddress('a@example.com,b@example.com'), false);
  assert.equal(isSingleSafeAddress('a@example.com\r\nBcc: x@y.z'), false);
  assert.equal(isSingleSafeAddress('Name <a@example.com>'), false);
});

test('retry classification only retries when the message was provably not accepted', () => {
  assert.deepEqual(
    { r: classifySendError({ responseCode: 421, message: 'try later' }).retryable, a: classifySendError({ responseCode: 421 }).ambiguous },
    { r: true, a: false }
  );
  assert.equal(classifySendError({ responseCode: 550, message: 'no such user' }).retryable, false);
  assert.equal(classifySendError({ code: 'ECONNECTION', command: 'CONN', message: 'refused' }).retryable, true);
  assert.equal(classifySendError({ code: 'ETIMEDOUT', message: 'timeout' }).retryable, true);
  const midData = classifySendError({ code: 'ETIMEDOUT', command: 'DATA', message: 'timeout' });
  assert.equal(midData.retryable, false);
  assert.equal(midData.ambiguous, true, 'a failure during DATA may have delivered — never auto-resent');
  assert.equal(classifySendError({ code: 'EAUTH', message: 'bad login' }).retryable, false);
});

test('internal alert includes every field, escaped, with an admin link', () => {
  const out = renderInternalLeadEmail(
    {
      id: 'lead_9',
      type: 'CONTACT',
      name: 'Eve <Admin>',
      email: 'eve@example.com',
      phone: null,
      payload: { message: 'Need a <site>', budget: '$5k', event_id: 'secret-ish' },
      createdAt: new Date('2026-10-12T12:00:00Z'),
    },
    settings
  );
  assert.ok(out.subject.startsWith('New Contact form: Eve <Admin>'));
  assert.ok(out.html.includes('Need a &lt;site&gt;'));
  assert.ok(out.html.includes('Budget'));
  assert.ok(out.html.includes('/admin/leads?lead=lead_9'));
  assert.equal(out.html.includes('secret-ish'), false);
});
