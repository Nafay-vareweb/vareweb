import { prisma } from '@/lib/prisma';
import { deliverEmails, queueEmail } from '@/lib/server/email/outbox';
import { isSingleSafeAddress } from '@/lib/server/email/transport';
import { getEmailSettingsSafe } from '@/lib/server/email/leadEmails';
import { renderConfirmEmail, renderWelcomeStep, templateVarsForSubscriber } from '@/lib/server/email/newsletterTemplates';
import { generateNewsletterToken } from '@/lib/server/newsletter/tokens';
import { nextWelcomeSendAt } from '@/lib/server/newsletter/schedule';
import { getSetting } from '@/lib/server/settings';

// Signup -> confirm -> unsubscribe lifecycle for NewsletterSubscriber. The
// recurring welcome-day-2..7 / ongoing-broadcast sends live in
// src/lib/server/newsletter/automation.ts (the scheduled job) — this file
// only covers the transactional, request-triggered edges.

const CONFIRM_TOKEN_TTL_MS = 7 * 24 * 60 * 60_000; // 7 days

function siteUrl(websiteUrl: string): string {
  return websiteUrl.replace(/\/+$/, '');
}

export function confirmUrlFor(websiteUrl: string, token: string): string {
  return `${siteUrl(websiteUrl)}/api/newsletter/confirm?token=${encodeURIComponent(token)}`;
}

export function unsubscribePageUrlFor(websiteUrl: string, token: string): string {
  return `${siteUrl(websiteUrl)}/newsletter/unsubscribe?token=${encodeURIComponent(token)}`;
}

export function unsubscribeApiUrlFor(websiteUrl: string, token: string): string {
  return `${siteUrl(websiteUrl)}/api/newsletter/unsubscribe?token=${encodeURIComponent(token)}`;
}

/** List-Unsubscribe / List-Unsubscribe-Post (RFC 8058) — mail clients POST here directly, no page view. */
export function unsubscribeHeaders(websiteUrl: string, token: string): Record<string, string> {
  return {
    'List-Unsubscribe': `<${unsubscribeApiUrlFor(websiteUrl, token)}>`,
    'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
  };
}

/**
 * Called from the NEWSLETTER-lead signup path. Upserts by email (a prior
 * unsubscribe re-enrolls the same row) and queues the double opt-in email.
 * Returns the outbox id so the caller can fold it into its own delivery
 * batch — never delivers it itself.
 */
export async function enrollNewsletterSignup(input: { leadId?: string | null; email: string; name?: string | null }): Promise<{ queuedEmailId: string | null }> {
  const email = input.email.trim().toLowerCase();
  if (!isSingleSafeAddress(email)) return { queuedEmailId: null };

  const existing = await prisma.newsletterSubscriber.findUnique({ where: { email } });
  const freshToken = { confirmToken: generateNewsletterToken(), confirmTokenExpiresAt: new Date(Date.now() + CONFIRM_TOKEN_TTL_MS) };

  let subscriber;
  if (!existing) {
    subscriber = await prisma.newsletterSubscriber.create({
      data: {
        email,
        name: input.name ?? null,
        leadId: input.leadId ?? null,
        status: 'PENDING_CONFIRM',
        stage: 'WELCOME',
        welcomeDay: 0,
        ...freshToken,
        unsubscribeToken: generateNewsletterToken(),
        source: 'SIGNUP',
      },
    });
  } else if (existing.status === 'UNSUBSCRIBED') {
    subscriber = await prisma.newsletterSubscriber.update({
      where: { id: existing.id },
      data: {
        name: input.name ?? existing.name,
        leadId: input.leadId ?? existing.leadId,
        status: 'PENDING_CONFIRM',
        stage: 'WELCOME',
        welcomeDay: 0,
        nextSendAt: null,
        unsubscribedAt: null,
        ...freshToken,
      },
    });
  } else if (existing.status === 'PENDING_CONFIRM') {
    // Resend the SAME unexpired token rather than invalidating a confirm
    // link already sitting in the person's inbox from an earlier attempt.
    const tokenStillValid = existing.confirmToken && existing.confirmTokenExpiresAt && existing.confirmTokenExpiresAt > new Date();
    subscriber = tokenStillValid ? existing : await prisma.newsletterSubscriber.update({ where: { id: existing.id }, data: freshToken });
  } else {
    // Already ACTIVE — nothing to (re)send.
    return { queuedEmailId: null };
  }

  if (!subscriber.confirmToken) return { queuedEmailId: null };

  const settings = await getEmailSettingsSafe();
  const vars = templateVarsForSubscriber(subscriber, settings);
  const rendered = renderConfirmEmail(vars, settings, confirmUrlFor(settings.websiteUrl, subscriber.confirmToken));
  const queued = await queueEmail({
    kind: 'NEWSLETTER',
    newsletterSubscriberId: subscriber.id,
    to: subscriber.email,
    toName: subscriber.name ?? null,
    subject: rendered.subject,
    html: rendered.html,
    text: rendered.text,
    dedupeKey: `newsletter:confirm:${subscriber.id}:${subscriber.confirmToken}`,
  });
  return { queuedEmailId: !queued.duplicate && queued.status === 'PENDING' ? queued.id : null };
}

export type ConfirmResult = { ok: true } | { ok: false; reason: 'not-found' | 'expired' };

/** GET-triggered on purpose — low risk if a link-scanner visits it early; see the unsubscribe page for the higher-risk case. */
export async function confirmSubscriber(token: string): Promise<ConfirmResult> {
  const subscriber = await prisma.newsletterSubscriber.findUnique({ where: { confirmToken: token } });
  if (!subscriber || subscriber.status !== 'PENDING_CONFIRM') return { ok: false, reason: 'not-found' };
  if (subscriber.confirmTokenExpiresAt && subscriber.confirmTokenExpiresAt < new Date()) return { ok: false, reason: 'expired' };

  const now = new Date();
  const settings = await getEmailSettingsSafe();
  const automation = await getSetting('newsletter.automation');
  const step = await prisma.newsletterStep.findUnique({ where: { day: 1 } });

  let queuedEmailId: string | null = null;
  // Day 1 still "happens" even if disabled/missing — the pointer advances either way.
  if (step && step.enabled) {
    const vars = templateVarsForSubscriber(subscriber, settings);
    const rendered = renderWelcomeStep(step, 1, vars, settings, unsubscribePageUrlFor(settings.websiteUrl, subscriber.unsubscribeToken));
    const queued = await queueEmail({
      kind: 'NEWSLETTER',
      newsletterSubscriberId: subscriber.id,
      to: subscriber.email,
      toName: subscriber.name ?? null,
      subject: rendered.subject,
      html: rendered.html,
      text: rendered.text,
      dedupeKey: `newsletter:welcome:${subscriber.id}:day1`,
      headers: unsubscribeHeaders(settings.websiteUrl, subscriber.unsubscribeToken),
    });
    queuedEmailId = !queued.duplicate && queued.status === 'PENDING' ? queued.id : null;
  }

  await prisma.newsletterSubscriber.update({
    where: { id: subscriber.id },
    data: {
      status: 'ACTIVE',
      confirmedAt: now,
      confirmToken: null,
      confirmTokenExpiresAt: null,
      welcomeDay: 1,
      nextSendAt: nextWelcomeSendAt(now, automation),
    },
  });

  // Best-effort immediate delivery so day 1 doesn't wait for the next
  // minute's queue tick; the job still picks it up on retry if this throws.
  if (queuedEmailId) await deliverEmails([queuedEmailId]).catch(() => {});
  return { ok: true };
}

export type UnsubscribeResult = { ok: true; already: boolean; email: string } | { ok: false };

/** Idempotent — safe to call twice (header-driven one-click POST + a page-click POST can both fire). */
export async function unsubscribe(token: string): Promise<UnsubscribeResult> {
  const subscriber = await prisma.newsletterSubscriber.findUnique({ where: { unsubscribeToken: token } });
  if (!subscriber) return { ok: false };
  if (subscriber.status === 'UNSUBSCRIBED') return { ok: true, already: true, email: subscriber.email };
  await prisma.newsletterSubscriber.update({
    where: { id: subscriber.id },
    data: { status: 'UNSUBSCRIBED', unsubscribedAt: new Date(), nextSendAt: null },
  });
  return { ok: true, already: false, email: subscriber.email };
}

/** Read-only — for the unsubscribe landing page, which must not mutate anything on a plain page load. */
export async function lookupByUnsubscribeToken(token: string): Promise<{ email: string; alreadyUnsubscribed: boolean } | null> {
  const subscriber = await prisma.newsletterSubscriber.findUnique({ where: { unsubscribeToken: token }, select: { email: true, status: true } });
  if (!subscriber) return null;
  return { email: subscriber.email, alreadyUnsubscribed: subscriber.status === 'UNSUBSCRIBED' };
}
