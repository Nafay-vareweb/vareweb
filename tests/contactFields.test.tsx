import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { useEmailField, useNameField, usePhoneField, type FieldBinding } from '@/hooks/useContactFields';
import { FieldMessage } from '@/components/forms/FieldMessage';

// Server-render checks (no DOM here): the attributes the hook puts on an input
// and what the message component shows. Interactive behaviour — when a message
// first appears, the browser validity state — needs a browser.

function Demo({ email, phone }: { email: string; phone: string }) {
  const emailField = useEmailField(email, () => {}, { required: true });
  const phoneField = usePhoneField(phone, () => {});
  return (
    <form>
      <input {...emailField.inputProps} />
      <FieldMessage field={emailField} />
      <input {...phoneField.inputProps} />
      <FieldMessage field={phoneField} />
    </form>
  );
}

function NameDemo({ value }: { value: string }) {
  const field = useNameField(value, () => {}, { label: 'first name', autoComplete: 'given-name' });
  return <input {...field.inputProps} />;
}

test('name input is mandatory and carries its autofill hint', () => {
  const html = renderToStaticMarkup(<NameDemo value="" />);
  assert.match(html, /required=""/);
  assert.match(html, /autoComplete="given-name"/);
  assert.match(html, /type="text"/);
  assert.doesNotMatch(html, /aria-invalid/); // not flagged until visited
});

test('email input gets the email keyboard, autofill hint and required flag', () => {
  const html = renderToStaticMarkup(<Demo email="" phone="" />);
  assert.match(html, /inputMode="email"/);
  assert.match(html, /autoComplete="email"/);
  assert.match(html, /autoCapitalize="none"/);
  assert.match(html, /spellCheck="false"/);
  assert.match(html, /required=""/);
  // type=text on purpose: the browser's own email check is looser than ours (it accepts "a@b").
  assert.doesNotMatch(html, /type="email"/);
});

test('phone input gets the number pad and a national-number autofill hint', () => {
  const html = renderToStaticMarkup(<Demo email="" phone="" />);
  assert.match(html, /type="tel"/);
  assert.match(html, /inputMode="tel"/);
  assert.match(html, /autoComplete="tel-national"/);
});

test('nothing is flagged before the person has visited the field', () => {
  // Invalid values, but untouched: no message, no aria-invalid.
  const html = renderToStaticMarkup(<Demo email="jane@gmial" phone="123" />);
  assert.doesNotMatch(html, /<p/);
  assert.doesNotMatch(html, /aria-invalid/);
});

test('a phone value is rendered as given (formatting happens on input, not render)', () => {
  const html = renderToStaticMarkup(<Demo email="a@b.com" phone="(214) 234-5678" />);
  assert.match(html, /value="\(214\) 234-5678"/);
});

function binding(over: Partial<FieldBinding>): FieldBinding {
  return {
    inputProps: {} as FieldBinding['inputProps'],
    error: null,
    suggestion: null,
    applySuggestion: () => {},
    validate: () => true,
    focus: () => {},
    reset: () => {},
    messageId: 'msg',
    ...over,
  };
}

test('FieldMessage renders nothing when there is nothing to say', () => {
  assert.equal(renderToStaticMarkup(<FieldMessage field={binding({})} />), '');
});

test('FieldMessage shows an error as an alert', () => {
  const html = renderToStaticMarkup(<FieldMessage field={binding({ error: 'That email is missing the @.' })} />);
  assert.match(html, /role="alert"/);
  assert.match(html, /That email is missing the @\./);
  assert.match(html, /id="msg"/);
});

test('FieldMessage offers a typo fix as a button, and a lone hint is not an alert', () => {
  const html = renderToStaticMarkup(<FieldMessage field={binding({ suggestion: 'jane@gmail.com' })} />);
  assert.match(html, /Did you mean/);
  assert.match(html, /<button type="button"[^>]*>jane@gmail\.com<\/button>/);
  assert.doesNotMatch(html, /role="alert"/);
});

test('FieldMessage uses lighter colours on always-dark surfaces', () => {
  assert.match(renderToStaticMarkup(<FieldMessage onDark field={binding({ error: 'x' })} />), /text-red-300/);
  assert.match(renderToStaticMarkup(<FieldMessage onDark field={binding({ suggestion: 'a@b.com' })} />), /text-amber-300/);
  assert.doesNotMatch(renderToStaticMarkup(<FieldMessage field={binding({ error: 'x' })} />), /text-red-300/);
});
