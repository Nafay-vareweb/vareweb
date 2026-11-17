// Email + phone rules shared by every form and every API route.
//
// Pure functions with no dependencies, so the exact same rules run in the
// browser (instant, friendly feedback while someone fills a form) and on the
// server (the check that can't be bypassed — see src/lib/server/fields.ts).
// Nothing here makes a network call: we check that an address / number is
// well-formed and plausible, not that it is reachable.

// ─── Name ─────────────────────────────────────────────────────────────────────

export const NAME_MAX_LENGTH = 100;

export type NameCheck = { ok: true; value: string } | { ok: false; error: string };

/**
 * A required name: not blank (the browser's own `required` lets "   " through),
 * at least one letter, tidied (trimmed, runs of spaces collapsed). `label` is the
 * word used in the messages: "name", "first name", "last name".
 */
export function validateName(raw: unknown, label = 'name'): NameCheck {
  const value = typeof raw === 'string' ? raw.replace(INVISIBLE_CHARS, '').replace(/\s+/g, ' ').trim() : '';
  if (!value) return { ok: false, error: `Please enter your ${label}.` };
  if (value.length > NAME_MAX_LENGTH) return { ok: false, error: `That ${label} is too long.` };
  if (!/\p{L}/u.test(value)) return { ok: false, error: `Please enter a valid ${label}.` };
  return { ok: true, value };
}

// ─── Email ────────────────────────────────────────────────────────────────────

/** Prisma maps `@unique String` to VARCHAR(191) on MariaDB, so that is the real ceiling. */
export const EMAIL_MAX_LENGTH = 191;

// Zero-width characters that ride along when an address is copied from a web
// page, PDF or chat app. They are invisible, so the person can't fix them.
const INVISIBLE_CHARS = /[​-‍⁠﻿]/g;

/**
 * Tidies pasted input without changing what the person meant: trims, drops
 * invisible characters, unwraps `Jane <jane@x.com>` / `mailto:` and lowercases
 * (login lowercases the typed address too, so stored emails must match).
 */
export function cleanEmail(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  let value = raw.replace(INVISIBLE_CHARS, '').trim();
  const bracketed = value.match(/<([^<>\s]+)>$/);
  if (bracketed) value = bracketed[1];
  value = value.replace(/^mailto:/i, '');
  return value.trim().toLowerCase();
}

const LOCAL_PART = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const DOMAIN_LABEL = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
const TLD = /^(?:[a-z]{2,24}|xn--[a-z0-9-]{2,59})$/;

// Endings that are not real top-level domains but are one slip of the finger
// away from ".com". An address ending in one can never receive mail.
const IMPOSSIBLE_TLDS = new Set(['con', 'cmo', 'vom', 'ocm', 'comm', 'coom', 'xom']);

// Misspelled versions of the big mailbox providers. These are well-formed, so
// we only *suggest* the fix (never block): a real person is almost never at
// "gmial.com", but we'd rather ask than turn someone away.
const DOMAIN_TYPOS: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmil.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmeil.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.om': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'yhoo.com': 'yahoo.com',
  'yahou.com': 'yahoo.com',
  'hotmial.com': 'hotmail.com',
  'hotmai.com': 'hotmail.com',
  'hotmal.com': 'hotmail.com',
  'hotnail.com': 'hotmail.com',
  'homail.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outloook.com': 'outlook.com',
  'outllok.com': 'outlook.com',
  'iclould.com': 'icloud.com',
  'icoud.com': 'icloud.com',
};

export type EmailCheck =
  | { ok: true; value: string; suggestion?: string }
  | { ok: false; error: string; suggestion?: string };

const EMAIL_EXAMPLE = 'It should look like name@example.com.';

/** The corrected address if the domain is a known typo of a popular provider. */
export function suggestEmail(email: string): string | null {
  const at = email.lastIndexOf('@');
  if (at < 1) return null;
  const fixed = DOMAIN_TYPOS[email.slice(at + 1)];
  return fixed ? `${email.slice(0, at)}@${fixed}` : null;
}

export function validateEmail(raw: unknown): EmailCheck {
  const value = cleanEmail(raw);
  if (!value) return { ok: false, error: 'Please enter your email address.' };
  if (value.length > EMAIL_MAX_LENGTH) return { ok: false, error: 'That email address is too long.' };
  if (/\s/.test(value)) return { ok: false, error: "An email address can't contain spaces." };

  const at = value.indexOf('@');
  if (at === -1) return { ok: false, error: `That email is missing the @. ${EMAIL_EXAMPLE}` };
  if (value.indexOf('@', at + 1) !== -1) return { ok: false, error: `That email has more than one @. ${EMAIL_EXAMPLE}` };

  const local = value.slice(0, at);
  const domain = value.slice(at + 1);
  if (!local) return { ok: false, error: `Add the part before the @. ${EMAIL_EXAMPLE}` };
  if (!domain) return { ok: false, error: `Add the part after the @. ${EMAIL_EXAMPLE}` };
  if (local.length > 64 || !LOCAL_PART.test(local)) {
    return { ok: false, error: `That email has a character or dot placement that isn't allowed. ${EMAIL_EXAMPLE}` };
  }

  const labels = domain.split('.');
  if (labels.length < 2) return { ok: false, error: `That email needs an ending like .com. ${EMAIL_EXAMPLE}` };
  if (domain.length > 253 || !labels.every((l) => l.length <= 63 && DOMAIN_LABEL.test(l))) {
    return { ok: false, error: `The part after the @ doesn't look right. ${EMAIL_EXAMPLE}` };
  }

  const tld = labels[labels.length - 1];
  if (IMPOSSIBLE_TLDS.has(tld)) {
    return { ok: false, error: `".${tld}" looks like a typo.`, suggestion: `${local}@${labels.slice(0, -1).join('.')}.com` };
  }
  if (!TLD.test(tld)) return { ok: false, error: `That email's ending (.${tld}) doesn't look right. ${EMAIL_EXAMPLE}` };

  const suggestion = suggestEmail(value);
  return suggestion ? { ok: true, value, suggestion } : { ok: true, value };
}

export function isValidEmail(raw: unknown): boolean {
  return validateEmail(raw).ok;
}

// ─── Phone ────────────────────────────────────────────────────────────────────

/** Where numbers are expected from. 'US' is strict; 'ANY' also accepts international numbers (admin tools). */
export type PhoneRegion = 'US' | 'ANY';

export type PhoneCheck = { ok: true; value: string; e164?: string } | { ok: false; error: string };

const US_EXAMPLE = '(214) 234-5678';

/**
 * Digits of a US number without the country code. North American area codes
 * never start with 1, so a leading 1 is always the country code — that is what
 * lets people paste "+1 214…", "1-214…" or just "214…" and get the same result.
 */
export function usNationalDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  return digits.startsWith('1') ? digits.slice(1) : digits;
}

/**
 * Live formatter for a US phone input: "2142345678" → "(214) 234-5678".
 * Never shows "+1" (it is added when saved). A "+" with another country code is
 * left alone so validation can explain that only US numbers are accepted,
 * rather than silently chopping it into a different, wrong number.
 */
export function formatUsPhoneInput(raw: string): string {
  if (/^\s*\+\s*[02-9]/.test(raw)) return raw.slice(0, 20);
  const d = usNationalDigits(raw).slice(0, 10);
  if (d.length === 0) return '';
  if (d.length <= 3) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

/**
 * Checks a US (North American) number and returns it in one canonical form,
 * "+1 (214) 234-5678": readable in the admin, dialable, and carrying the
 * country code GoHighLevel and Meta need to match the person.
 * Rules are the structural ones that can't be wrong: 10 digits, area code and
 * exchange start with 2–9 and aren't N11 (911, 411…), and no obviously fake
 * numbers (all one digit, or the 555-01xx range reserved for fiction). It does
 * not look numbers up, so a well-formed number that isn't assigned still passes.
 */
export function validateUsPhone(raw: unknown): PhoneCheck {
  const text = typeof raw === 'string' ? raw.trim() : '';
  if (!text) return { ok: false, error: 'Please enter your phone number.' };
  if (!/^\+?[\d\s().-]+$/.test(text)) {
    return { ok: false, error: 'Phone numbers can only contain digits (and spaces, dashes, brackets).' };
  }

  let digits = text.replace(/\D/g, '');
  if (text.startsWith('+')) {
    if (!digits.startsWith('1')) {
      return { ok: false, error: `We can only reach US numbers (+1) here. Please enter a US number like ${US_EXAMPLE}.` };
    }
    digits = digits.slice(1);
  } else if (digits.length === 11 && digits.startsWith('1')) {
    digits = digits.slice(1);
  }

  if (digits.length < 10) {
    return { ok: false, error: `That number is too short — a US number has 10 digits, like ${US_EXAMPLE}.` };
  }
  if (digits.length > 10) {
    return { ok: false, error: `That number is too long — a US number has 10 digits, like ${US_EXAMPLE}.` };
  }

  const area = digits.slice(0, 3);
  const exchange = digits.slice(3, 6);
  const line = digits.slice(6);

  if (!/^[2-9]/.test(area)) return { ok: false, error: "The area code (first 3 digits) can't start with 0 or 1." };
  if (area.endsWith('11')) return { ok: false, error: "That area code isn't valid. Please check the first 3 digits." };
  if (!/^[2-9]/.test(exchange)) return { ok: false, error: "The 3 digits after the area code can't start with 0 or 1." };
  if (exchange.endsWith('11')) return { ok: false, error: "That number isn't valid. Please check the digits after the area code." };
  if (/^(\d)\1{9}$/.test(digits) || (exchange === '555' && /^01\d\d$/.test(line))) {
    return { ok: false, error: 'Please enter your real phone number.' };
  }

  return { ok: true, value: `+1 (${area}) ${exchange}-${line}`, e164: `+1${digits}` };
}

/**
 * Region-aware check. 'ANY' is for admin tools where a record may legitimately
 * hold a non-US number (the HR team includes a Pakistan delivery hub): valid US
 * numbers are still normalised to the canonical form, anything else just has to
 * look like a phone number (7–15 digits, sensible characters).
 */
export function validatePhone(raw: unknown, region: PhoneRegion = 'US'): PhoneCheck {
  if (region === 'US') return validateUsPhone(raw);

  const text = typeof raw === 'string' ? raw.trim() : '';
  if (!text) return { ok: false, error: 'Please enter a phone number.' };
  const us = validateUsPhone(text);
  if (us.ok) return us;

  if (!/^\+?[\d\s().-]+$/.test(text)) {
    return { ok: false, error: 'Phone numbers can only contain digits (and spaces, dashes, brackets, a leading +).' };
  }
  const digits = text.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    return { ok: false, error: 'That phone number looks too short or too long. Include the area/country code, e.g. +92 300 1234567.' };
  }
  if (/^(\d)\1+$/.test(digits)) return { ok: false, error: 'Please enter a real phone number.' };

  return { ok: true, value: text.replace(/\s+/g, ' '), ...(text.startsWith('+') ? { e164: `+${digits}` } : {}) };
}

export function isValidPhone(raw: unknown, region: PhoneRegion = 'US'): boolean {
  return validatePhone(raw, region).ok;
}

/** Digits only, for search: "+1 (214) 234-5678" → "12142345678". */
export function phoneDigits(raw: string | null | undefined): string {
  return (raw ?? '').replace(/\D/g, '');
}
