import { test } from 'node:test';
import assert from 'node:assert/strict';
import { z } from 'zod';
import {
  cleanEmail,
  formatUsPhoneInput,
  isValidEmail,
  phoneDigits,
  suggestEmail,
  validateEmail,
  validateName,
  validatePhone,
  validateUsPhone,
} from '@/lib/validation';
import { emailField, formErrorMessage, nameField, optionalEmailField, optionalPhoneField, phoneField } from '@/lib/server/fields';

// ── Name ────────────────────────────────────────────────────────────────────

test('names are required, tidied, and need a letter', () => {
  const ok = validateName('  Mary   Jane ​ Watson ');
  assert.equal(ok.ok && ok.value, 'Mary Jane Watson');
  for (const name of ["O'Brien", 'Anne-Marie', 'José', 'Li']) assert.equal(validateName(name).ok, true, name);

  for (const bad of ['', '   ', '​', '1234', '---', undefined, null, 42]) {
    assert.equal(validateName(bad).ok, false, `${JSON.stringify(bad)} should be invalid`);
  }
  assert.equal(validateName('x'.repeat(101)).ok, false);
});

test('name messages use the field label', () => {
  const r = validateName('', 'first name');
  assert.equal(r.ok, false);
  if (!r.ok) assert.equal(r.error, 'Please enter your first name.');
});

test('nameField trims for the API and reports a custom message', () => {
  const schema = z.object({ name: nameField });
  assert.equal(schema.parse({ name: '  Jane  Doe ' }).name, 'Jane Doe');
  const blank = schema.safeParse({ name: '   ' });
  assert.equal(blank.success, false);
  if (!blank.success) assert.equal(formErrorMessage(blank.error, 'fallback'), 'Please enter your name.');
  assert.equal(schema.safeParse({}).success, false); // missing entirely
});

test('name + email + phone together: the contact-form shape needs all three', () => {
  const schema = z.object({ name: nameField, email: emailField, phone: phoneField() });
  assert.deepEqual(schema.parse({ name: 'Jane Doe', email: 'Jane@Example.com', phone: '214 234 5678' }), {
    name: 'Jane Doe',
    email: 'jane@example.com',
    phone: '+1 (214) 234-5678',
  });
  for (const missing of ['name', 'email', 'phone'] as const) {
    const input = { name: 'Jane Doe', email: 'jane@example.com', phone: '2142345678', [missing]: '' };
    assert.equal(schema.safeParse(input).success, false, `blank ${missing} should fail`);
    const { [missing]: _omitted, ...rest } = { name: 'Jane Doe', email: 'jane@example.com', phone: '2142345678' };
    assert.equal(schema.safeParse(rest).success, false, `absent ${missing} should fail`);
  }
});

// ── Email ───────────────────────────────────────────────────────────────────

test('real-world addresses are accepted and normalised', () => {
  const good: Array<[string, string]> = [
    ['jane@example.com', 'jane@example.com'],
    ['  Jane.Doe@Example.COM  ', 'jane.doe@example.com'],
    ['first+tag@sub.domain.co.uk', 'first+tag@sub.domain.co.uk'],
    ["o'brien@acme-corp.io", "o'brien@acme-corp.io"],
    ['a_b-c@x1.dev', 'a_b-c@x1.dev'],
    ['mailto:jane@example.com', 'jane@example.com'],
    ['Jane Doe <jane@example.com>', 'jane@example.com'],
    ['jane​@example.com', 'jane@example.com'], // zero-width space from a copy-paste
    ['user@xn--bcher-kva.example', 'user@xn--bcher-kva.example'],
  ];
  for (const [input, expected] of good) {
    const result = validateEmail(input);
    assert.equal(result.ok, true, `${input} should be valid`);
    if (result.ok) assert.equal(result.value, expected);
  }
});

test('malformed addresses are rejected', () => {
  const bad = [
    '',
    '   ',
    'plainaddress',
    'missing-at.example.com',
    '@example.com',
    'jane@',
    'jane@example', // no ending
    'jane@@example.com',
    'jane@exam ple.com',
    'jane doe@example.com',
    'jane..doe@example.com',
    '.jane@example.com',
    'jane.@example.com',
    'jane@-example.com',
    'jane@example-.com',
    'jane@example..com',
    'jane@example.c', // one-letter ending
    'jane@example.123',
    'jane@192.168.0.1',
    'jane(comment)@example.com',
    `${'a'.repeat(65)}@example.com`,
    `jane@${'a'.repeat(64)}.com`,
    `${'a'.repeat(190)}@example.com`, // over the 191-char column limit
  ];
  for (const input of bad) assert.equal(isValidEmail(input), false, `${JSON.stringify(input.slice(0, 40))} should be invalid`);
});

test('non-string input is never valid', () => {
  for (const input of [undefined, null, 42, {}, []]) assert.equal(isValidEmail(input), false);
});

test('impossible endings are blocked with a fix suggestion', () => {
  for (const [input, fixed] of [
    ['jane@gmail.con', 'jane@gmail.com'],
    ['jane@acme.cmo', 'jane@acme.com'],
    ['jane@shop.example.vom', 'jane@shop.example.com'],
  ]) {
    const result = validateEmail(input);
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.suggestion, fixed);
  }
});

test('typo domains of big providers get a suggestion but are not blocked', () => {
  const result = validateEmail('Jane@Gmial.com');
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.value, 'jane@gmial.com');
    assert.equal(result.suggestion, 'jane@gmail.com');
  }
  assert.equal(suggestEmail('jane@gmail.com'), null);
  assert.equal(suggestEmail('jane@yahooo.com'), 'jane@yahoo.com');
  assert.equal(suggestEmail('nodomain'), null);
});

test('error messages tell the person what to fix', () => {
  const message = (input: string) => {
    const r = validateEmail(input);
    return r.ok ? '' : r.error;
  };
  assert.match(message(''), /enter your email/i);
  assert.match(message('jane.example.com'), /missing the @/i);
  assert.match(message('a@b@c.com'), /more than one @/i);
  assert.match(message('jane@example'), /ending like \.com/i);
  assert.match(message('jane doe@example.com'), /spaces/i);
});

test('cleanEmail leaves non-strings empty', () => {
  assert.equal(cleanEmail(undefined), '');
  assert.equal(cleanEmail('  A@B.com '), 'a@b.com');
});

// ── US phone ────────────────────────────────────────────────────────────────

test('any common way of writing a US number is accepted and normalised', () => {
  for (const input of [
    '2142345678',
    '(214) 234-5678',
    '214-234-5678',
    '214.234.5678',
    '214 234 5678',
    '1 214 234 5678',
    '12142345678',
    '+1 214 234 5678',
    '+1 (214) 234-5678',
    '+12142345678',
    '  (214)234-5678  ',
  ]) {
    const r = validateUsPhone(input);
    assert.equal(r.ok, true, `${input} should be valid`);
    if (r.ok) {
      assert.equal(r.value, '+1 (214) 234-5678');
      assert.equal(r.e164, '+12142345678');
    }
  }
});

test('invalid US numbers are rejected with a reason', () => {
  const reasons: Array<[string, RegExp]> = [
    ['', /enter your phone/i],
    ['214234567', /too short/i],
    ['21423456789', /too long/i],
    ['0142345678', /area code.*0 or 1/i],
    ['(114) 234-5678', /area code.*0 or 1/i],
    ['(911) 234-5678', /area code isn't valid/i], // N11 service codes
    ['(214) 034-5678', /after the area code/i],
    ['(214) 134-5678', /after the area code/i],
    ['(214) 411-5678', /isn't valid/i],
    ['(214) 555-0123', /real phone/i], // 555-01xx is reserved for fiction
    ['2222222222', /real phone/i],
    ['9999999999', /real phone/i],
    ['+44 20 7946 0958', /US numbers/i],
    ['+92 300 1234567', /US numbers/i],
    ['214-ABC-5678', /only contain digits/i],
    ['214+234+5678', /only contain digits/i],
  ];
  for (const [input, pattern] of reasons) {
    const r = validateUsPhone(input);
    assert.equal(r.ok, false, `${input} should be invalid`);
    if (!r.ok) assert.match(r.error, pattern, input);
  }
});

test('real-looking numbers in the 555 exchange outside the fiction range still pass', () => {
  assert.equal(validateUsPhone('(214) 555-1212').ok, true);
});

test('formatUsPhoneInput formats as you type and never shows +1', () => {
  const steps: Array<[string, string]> = [
    ['', ''],
    ['2', '(2'],
    ['214', '(214'],
    ['2142', '(214) 2'],
    ['214234', '(214) 234'],
    ['2142345', '(214) 234-5'],
    ['2142345678', '(214) 234-5678'],
    ['21423456789999', '(214) 234-5678'], // capped at 10 digits
    ['+1 214 234 5678', '(214) 234-5678'],
    ['1-214-234-5678', '(214) 234-5678'],
    ['1', ''], // a lone leading 1 is the country code
    ['abc', ''],
  ];
  for (const [input, expected] of steps) assert.equal(formatUsPhoneInput(input), expected, JSON.stringify(input));
});

test('formatUsPhoneInput is stable when re-applied (no cursor/backspace trap)', () => {
  for (const value of ['(214', '(214) 2', '(214) 234', '(214) 234-5', '(214) 234-5678']) {
    assert.equal(formatUsPhoneInput(value), value);
  }
  // Backspacing over a separator just collapses to the digits already typed.
  assert.equal(formatUsPhoneInput('(214) '), '(214');
  assert.equal(formatUsPhoneInput('(214) 234-'), '(214) 234');
});

test('formatUsPhoneInput leaves a non-US country code for validation to explain', () => {
  assert.equal(formatUsPhoneInput('+44 20 7946 0958'), '+44 20 7946 0958');
  assert.equal(validateUsPhone(formatUsPhoneInput('+44 20 7946 0958')).ok, false);
});

// ── Region 'ANY' (admin tools) ──────────────────────────────────────────────

test("region 'ANY' normalises US numbers and accepts plausible international ones", () => {
  const us = validatePhone('2142345678', 'ANY');
  assert.equal(us.ok && us.value, '+1 (214) 234-5678');

  const pk = validatePhone('+92  300 1234567', 'ANY');
  assert.equal(pk.ok, true);
  if (pk.ok) {
    assert.equal(pk.value, '+92 300 1234567');
    assert.equal(pk.e164, '+923001234567');
  }
  assert.equal(validatePhone('0300 1234567', 'ANY').ok, true); // national format, no country code

  for (const bad of ['', '12345', '1'.repeat(16), 'call me', '0000000000000', '+92+300 1234567']) {
    assert.equal(validatePhone(bad, 'ANY').ok, false, `${bad} should be invalid`);
  }
});

test('phoneDigits keeps digits only', () => {
  assert.equal(phoneDigits('+1 (214) 234-5678'), '12142345678');
  assert.equal(phoneDigits(null), '');
});

// ── Zod fields (what the API routes use) ────────────────────────────────────

test('emailField normalises and reports our message', () => {
  const schema = z.object({ email: emailField });
  assert.equal(schema.parse({ email: ' Jane@Example.com ' }).email, 'jane@example.com');

  const bad = schema.safeParse({ email: 'jane@example' });
  assert.equal(bad.success, false);
  if (!bad.success) assert.match(formErrorMessage(bad.error, 'fallback'), /ending like \.com/);

  const missing = schema.safeParse({});
  assert.equal(missing.success, false);
  if (!missing.success) assert.equal(formErrorMessage(missing.error, 'fallback'), 'fallback'); // zod's own wording never leaks
});

test('optional fields allow blank/absent but never a bad value', () => {
  const schema = z.object({ email: optionalEmailField, phone: optionalPhoneField() });
  assert.deepEqual(schema.parse({}), {});
  assert.deepEqual(schema.parse({ email: '', phone: '' }), { email: '', phone: '' });
  assert.deepEqual(schema.parse({ email: 'A@b.co', phone: '214 234 5678' }), { email: 'a@b.co', phone: '+1 (214) 234-5678' });
  assert.equal(schema.safeParse({ phone: '123' }).success, false);
  assert.equal(schema.safeParse({ email: 'nope' }).success, false);
});

test('required phoneField rejects blank and respects the region', () => {
  assert.equal(z.object({ p: phoneField() }).safeParse({ p: '' }).success, false);
  assert.equal(z.object({ p: phoneField() }).safeParse({ p: '+92 300 1234567' }).success, false);
  assert.equal(z.object({ p: phoneField('ANY') }).safeParse({ p: '+92 300 1234567' }).success, true);
});
