import { prisma } from '@/lib/prisma';
import { queueEmail } from '@/lib/server/email/outbox';
import { getEmailSettingsSafe } from '@/lib/server/email/leadEmails';
import { renderIssue, renderWelcomeStep, templateVarsForSubscriber } from '@/lib/server/email/newsletterTemplates';
import { unsubscribeHeaders, unsubscribePageUrlFor } from '@/lib/server/newsletter/subscribers';
import { broadcastWindow, nextWelcomeSendAt } from '@/lib/server/newsletter/schedule';
import { getSetting, type NewsletterAutomationSettings } from '@/lib/server/settings';

// The recurring half of the newsletter drip: advances everyone due for
// their next welcome-series day, and — once a week's broadcast window
// opens — sends the next ready NewsletterIssue to every ONGOING subscriber.
// Day 1 and the confirm email are transactional and live in subscribers.ts
// instead; this only ever runs from the job runner (minute tick).
//
// Idempotency: every queued email carries a unique dedupeKey
// (`newsletter:welcome:<id>:day<N>` / `newsletter:issue:<issueId>:<id>`), so
// re-running this after a crash can never double-send — a repeat queueEmail
// call for the same key just returns the existing row. NewsletterIssue.sentAt
// is only written after its whole fan-out completes, so a crash mid-fan-out
// simply lets the next tick finish the same issue via the same dedupe keys.

const WELCOME_BATCH = 500;
const BROADCAST_BATCH = 500;

export interface NewsletterSequencerReport {
  welcome: { advanced: number; queued: number; skipped: number; errors: number };
  broadcast: { fired: boolean; issueId: string | null; recipientsQueued: number; skippedReason: string | null };
}

export async function runNewsletterSequencer(
  options: { now?: Date; settings?: NewsletterAutomationSettings } = {}
): Promise<NewsletterSequencerReport> {
  const now = options.now ?? new Date();
  const settings = options.settings ?? (await getSetting('newsletter.automation'));
  const welcome = { advanced: 0, queued: 0, skipped: 0, errors: 0 };

  if (!settings.enabled) {
    return { welcome, broadcast: { fired: false, issueId: null, recipientsQueued: 0, skippedReason: 'automation disabled' } };
  }

  const emailSettings = await getEmailSettingsSafe();

  // ── Welcome-series advancement (days 2-7; day 1 fires at confirm time) ──
  const due = await prisma.newsletterSubscriber.findMany({
    where: { status: 'ACTIVE', stage: 'WELCOME', nextSendAt: { lte: now } },
    take: WELCOME_BATCH,
  });

  for (const subscriber of due) {
    const day = subscriber.welcomeDay + 1;
    try {
      const step = day <= 7 ? await prisma.newsletterStep.findUnique({ where: { day } }) : null;
      if (step && step.enabled) {
        const vars = templateVarsForSubscriber(subscriber, emailSettings);
        const unsubUrl = unsubscribePageUrlFor(emailSettings.websiteUrl, subscriber.unsubscribeToken);
        const rendered = renderWelcomeStep(step, day, vars, emailSettings, unsubUrl);
        await queueEmail({
          kind: 'NEWSLETTER',
          newsletterSubscriberId: subscriber.id,
          to: subscriber.email,
          toName: subscriber.name ?? null,
          subject: rendered.subject,
          html: rendered.html,
          text: rendered.text,
          dedupeKey: `newsletter:welcome:${subscriber.id}:day${day}`,
          headers: unsubscribeHeaders(emailSettings.websiteUrl, subscriber.unsubscribeToken),
        });
        welcome.queued += 1;
      } else {
        // A disabled/missing day still consumes its slot so later days stay on schedule.
        welcome.skipped += 1;
      }
      const graduates = day >= 7;
      await prisma.newsletterSubscriber.update({
        where: { id: subscriber.id },
        data: {
          welcomeDay: day,
          stage: graduates ? 'ONGOING' : 'WELCOME',
          nextSendAt: graduates ? null : nextWelcomeSendAt(now, settings),
        },
      });
      welcome.advanced += 1;
    } catch (err) {
      welcome.errors += 1;
      console.error(`[newsletter] failed to advance subscriber ${subscriber.id} to day ${day}`, err);
    }
  }

  // ── Ongoing broadcast ─────────────────────────────────────────────────
  const { open, windowStart, windowEnd } = broadcastWindow(now, settings);
  if (!open) {
    return { welcome, broadcast: { fired: false, issueId: null, recipientsQueued: 0, skippedReason: 'not a broadcast window' } };
  }

  const alreadySentThisWindow = await prisma.newsletterIssue.count({ where: { sentAt: { gte: windowStart, lt: windowEnd } } });
  if (alreadySentThisWindow > 0) {
    return { welcome, broadcast: { fired: false, issueId: null, recipientsQueued: 0, skippedReason: 'already sent in this window' } };
  }

  const issue = await prisma.newsletterIssue.findFirst({
    where: { isReady: true, sentAt: null },
    orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
  });
  if (!issue) {
    return { welcome, broadcast: { fired: false, issueId: null, recipientsQueued: 0, skippedReason: 'no ready issue in the content queue' } };
  }

  let recipientsQueued = 0;
  let cursor: string | undefined;
  for (;;) {
    const batch = await prisma.newsletterSubscriber.findMany({
      where: { status: 'ACTIVE', stage: 'ONGOING' },
      orderBy: { id: 'asc' },
      take: BROADCAST_BATCH,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
    });
    if (batch.length === 0) break;
    for (const subscriber of batch) {
      try {
        const vars = templateVarsForSubscriber(subscriber, emailSettings);
        const unsubUrl = unsubscribePageUrlFor(emailSettings.websiteUrl, subscriber.unsubscribeToken);
        const rendered = renderIssue(issue, vars, emailSettings, unsubUrl);
        await queueEmail({
          kind: 'NEWSLETTER',
          newsletterSubscriberId: subscriber.id,
          to: subscriber.email,
          toName: subscriber.name ?? null,
          subject: rendered.subject,
          html: rendered.html,
          text: rendered.text,
          dedupeKey: `newsletter:issue:${issue.id}:${subscriber.id}`,
          headers: unsubscribeHeaders(emailSettings.websiteUrl, subscriber.unsubscribeToken),
        });
        recipientsQueued += 1;
      } catch (err) {
        console.error(`[newsletter] failed to queue issue ${issue.id} for subscriber ${subscriber.id}`, err);
      }
    }
    cursor = batch[batch.length - 1].id;
    if (batch.length < BROADCAST_BATCH) break;
  }

  // Only marked sent once the whole fan-out finishes — see the module note above.
  await prisma.newsletterIssue.update({ where: { id: issue.id }, data: { sentAt: now, recipientCount: recipientsQueued } });

  return { welcome, broadcast: { fired: true, issueId: issue.id, recipientsQueued, skippedReason: null } };
}
