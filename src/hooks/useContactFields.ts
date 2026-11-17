'use client';

import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react';
import { formatUsPhoneInput, validateEmail, validateName, validatePhone, type PhoneRegion } from '@/lib/validation';

// Friendly inline validation for email and phone inputs. Works with a plain
// <input> or the shadcn <Input> — spread `inputProps` onto it and render
// <FieldMessage field={…} /> underneath:
//
//   const email = useEmailField(form.email, (v) => set('email', v), { required: true });
//   <input {...email.inputProps} className="…" />
//   <FieldMessage field={email} />
//
// How it stays out of the way:
//   • nothing is flagged while someone is still typing — only after they leave
//     the field (or try to submit), and the message clears the moment it's fixed;
//   • the same rules also drive the browser's own validity state, so a normal
//     <form onSubmit> won't fire on a bad value and the browser points at the
//     field — no extra code in the form;
//   • likely typos (gmial.com) get a one-tap "Did you mean…?" and never block.
// For Save / Next buttons that aren't a form submit, call validateFields().

export interface FieldBinding {
  /** Spread onto the <input> / <Input>. */
  inputProps: {
    ref: React.RefObject<HTMLInputElement | null>;
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    onBlur: () => void;
    onInvalid: () => void;
    type: 'text' | 'tel';
    inputMode: 'text' | 'email' | 'tel';
    autoComplete: string;
    autoCapitalize?: 'none';
    spellCheck?: false;
    required?: true;
    'aria-invalid'?: true;
    'aria-describedby'?: string;
  };
  /** What to show under the field — only once the person has left it or tried to submit. */
  error: string | null;
  /** Non-blocking "did you mean…" for a likely typo. */
  suggestion: string | null;
  applySuggestion: () => void;
  /** Marks the field as attempted and returns whether it is valid. */
  validate: () => boolean;
  /** Moves focus to the field and shows the browser's message for it. */
  focus: () => void;
  /** Forgets that the field was visited — call when a form is cleared or reopened. */
  reset: () => void;
  messageId: string;
}

interface Attrs {
  type: 'text' | 'tel';
  inputMode: 'text' | 'email' | 'tel';
  autoComplete: string;
  autoCapitalize?: 'none';
  spellCheck?: false;
}

interface Binding {
  value: string;
  setValue: (value: string) => void;
  required: boolean;
  /** Shown when a required field is left empty. */
  requiredMessage: string;
  /** Returns an error message (or null if fine), an optional typo fix, and a tidied value to write back on blur. */
  check: (value: string) => { error: string | null; suggestion: string | null; normalized: string | null };
  attrs: Attrs;
  onChangeValue: (raw: string) => string;
}

function useField({ value, setValue, required, requiredMessage, check, attrs, onChangeValue }: Binding): FieldBinding {
  const ref = useRef<HTMLInputElement>(null);
  const messageId = useId();
  const [touched, setTouched] = useState(false);

  const blank = value.trim() === '';
  const result = blank
    ? { error: required ? requiredMessage : null, suggestion: null, normalized: '' }
    : check(value);
  const { error, suggestion } = result;

  // Keep the browser's own validity in step with ours. Runs after every render
  // so a field that mounts later (a multi-step form) picks it up too.
  useEffect(() => {
    ref.current?.setCustomValidity(error ?? '');
  });

  const visibleError = touched ? error : null;
  const visibleSuggestion = touched ? suggestion : null;

  return {
    inputProps: {
      ref,
      value,
      onChange: (e) => setValue(onChangeValue(e.target.value)),
      onBlur: () => {
        setTouched(true);
        // Tidy what they typed (trim, lowercase, one canonical phone format).
        if (!blank && result.normalized && result.normalized !== value) setValue(result.normalized);
      },
      onInvalid: () => setTouched(true),
      ...attrs,
      ...(required ? { required: true as const } : {}),
      ...(visibleError ? { 'aria-invalid': true as const } : {}),
      ...(visibleError || visibleSuggestion ? { 'aria-describedby': messageId } : {}),
    },
    error: visibleError,
    suggestion: visibleSuggestion,
    applySuggestion: () => {
      if (suggestion) setValue(suggestion);
    },
    validate: () => {
      setTouched(true);
      ref.current?.setCustomValidity(error ?? '');
      return error === null;
    },
    focus: () => {
      ref.current?.focus();
      ref.current?.reportValidity();
    },
    reset: () => setTouched(false),
    messageId,
  };
}

/**
 * A mandatory name field. The browser's own `required` lets "   " through; this
 * doesn't. `label` words the messages ("first name"); `autoComplete` is the
 * autofill hint ('name', 'given-name', 'family-name'). A call site that wants to
 * restrict what can be typed does it in its `setValue`.
 */
export function useNameField(
  value: string,
  setValue: (value: string) => void,
  { label = 'name', autoComplete = 'name' }: { label?: string; autoComplete?: 'name' | 'given-name' | 'family-name' } = {}
): FieldBinding {
  return useField({
    value,
    setValue,
    required: true,
    requiredMessage: `Please enter your ${label}.`,
    check: (v) => {
      const r = validateName(v, label);
      return r.ok ? { error: null, suggestion: null, normalized: r.value } : { error: r.error, suggestion: null, normalized: null };
    },
    attrs: { type: 'text', inputMode: 'text', autoComplete },
    onChangeValue: (raw) => raw,
  });
}

export function useEmailField(
  value: string,
  setValue: (value: string) => void,
  { required = false }: { required?: boolean } = {}
): FieldBinding {
  return useField({
    value,
    setValue,
    required,
    requiredMessage: 'Please enter your email address.',
    check: (v) => {
      const r = validateEmail(v);
      return r.ok
        ? { error: null, suggestion: r.suggestion ?? null, normalized: r.value }
        : { error: r.error, suggestion: r.suggestion ?? null, normalized: null };
    },
    attrs: { type: 'text', inputMode: 'email', autoComplete: 'email', autoCapitalize: 'none', spellCheck: false },
    onChangeValue: (raw) => raw,
  });
}

export function usePhoneField(
  value: string,
  setValue: (value: string) => void,
  { required = false, region = 'US' }: { required?: boolean; region?: PhoneRegion } = {}
): FieldBinding {
  return useField({
    value,
    setValue,
    required,
    requiredMessage: 'Please enter your phone number.',
    check: (v) => {
      const r = validatePhone(v, region);
      if (!r.ok) return { error: r.error, suggestion: null, normalized: null };
      // US fields are already formatted as typed; 'ANY' fields are tidied on blur.
      return { error: null, suggestion: null, normalized: region === 'US' ? null : r.value };
    },
    attrs: { type: 'tel', inputMode: 'tel', autoComplete: region === 'US' ? 'tel-national' : 'tel' },
    onChangeValue: (raw) => (region === 'US' ? formatUsPhoneInput(raw) : raw),
  });
}

/**
 * For buttons that aren't a form submit (Save, Next): checks every field,
 * shows all their messages, and focuses the first problem. Returns true if
 * they are all fine.
 */
export function validateFields(...fields: FieldBinding[]): boolean {
  const results = fields.map((field) => field.validate());
  const firstBad = fields.find((_, i) => !results[i]);
  firstBad?.focus();
  return !firstBad;
}
