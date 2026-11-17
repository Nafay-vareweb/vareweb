import { z } from 'zod';
import { validateEmail, validateName, validatePhone, type PhoneRegion } from '@/lib/validation';

// Zod building blocks for email and phone fields, so every API route enforces
// the same rules the forms show (src/lib/validation.ts) and stores the same
// normalised value. A failure carries a human-readable message — see
// formErrorMessage() for turning it into the response text.

/** A required name: not blank, has a letter, tidied. A missing field is reported as a plain "required" by the route's fallback. */
export const nameField = z.string().transform((raw, ctx) => {
  const check = validateName(raw);
  if (!check.ok) {
    ctx.addIssue({ code: 'custom', message: check.error });
    return z.NEVER;
  }
  return check.value;
});

/** A required, valid email; the parsed value is trimmed and lowercased. */
export const emailField = z.string().transform((raw, ctx) => {
  const check = validateEmail(raw);
  if (!check.ok) {
    ctx.addIssue({ code: 'custom', message: check.error });
    return z.NEVER;
  }
  return check.value;
});

/** An email that may be left blank (blank → ''); if present it must be valid. */
export const optionalEmailField = z
  .string()
  .optional()
  .transform((raw, ctx) => {
    if (raw === undefined || raw.trim() === '') return raw === undefined ? undefined : '';
    const check = validateEmail(raw);
    if (!check.ok) {
      ctx.addIssue({ code: 'custom', message: check.error });
      return z.NEVER;
    }
    return check.value;
  });

/** A required phone number, normalised ("+1 (214) 234-5678" for US numbers). */
export function phoneField(region: PhoneRegion = 'US') {
  return z.string().transform((raw, ctx) => {
    const check = validatePhone(raw, region);
    if (!check.ok) {
      ctx.addIssue({ code: 'custom', message: check.error });
      return z.NEVER;
    }
    return check.value;
  });
}

/** A phone number that may be left blank (blank → ''); if present it must be valid. */
export function optionalPhoneField(region: PhoneRegion = 'US') {
  return z
    .string()
    .optional()
    .transform((raw, ctx) => {
      if (raw === undefined || raw.trim() === '') return raw === undefined ? undefined : '';
      const check = validatePhone(raw, region);
      if (!check.ok) {
        ctx.addIssue({ code: 'custom', message: check.error });
        return z.NEVER;
      }
      return check.value;
    });
}

/**
 * The message to show the person after a failed parse. Our own email/phone
 * rules explain exactly what to fix; anything else (a missing name, a wrong
 * type) falls back to the route's generic text rather than leaking zod's
 * internal wording.
 */
export function formErrorMessage(error: z.ZodError, fallback: string): string {
  return error.issues.find((issue) => issue.code === 'custom')?.message ?? fallback;
}
