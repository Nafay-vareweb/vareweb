import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { LeadType } from '@/generated/prisma/enums';
import type { Prisma } from '@/generated/prisma/client';
import { sendToGHL } from '@/lib/server/ghl';
import { sendNotificationEmail } from '@/lib/email';
import { getClientIp, getClientUserAgent } from '@/lib/server/http';

export interface SubmitLeadInput {
  type: LeadType;
  name?: string;
  email?: string;
  phone?: string;
  payload: Record<string, unknown>;
  emailSubject: string;
  emailHtml: string;
}

/**
 * Single entry point used by every /api form route: persists the submission
 * as a Lead first (so it's never lost even if GHL or SMTP is down), then
 * forwards to GHL and sends the notification email in parallel, and finally
 * records whether each delivery path succeeded.
 *
 * When `req` is passed, the client's IP address and user agent are merged
 * into the payload forwarded to GHL as `client_ip_address`/`client_user_agent`
 * — required alongside the `fbp`/`fbc`/`event_id` fields formHandlers.ts
 * already attaches client-side for the GHL workflow's Facebook Conversions
 * API step to produce a well-matched server-side event.
 */
export async function submitLead(input: SubmitLeadInput, req?: NextRequest): Promise<{ ok: boolean; error?: string }> {
  const enrichedPayload = {
    ...input.payload,
    ...(req
      ? {
          client_ip_address: getClientIp(req),
          client_user_agent: getClientUserAgent(req),
        }
      : {}),
  };

  let leadId: string | null = null;

  try {
    const lead = await prisma.lead.create({
      data: {
        type: input.type,
        name: input.name,
        email: input.email,
        phone: input.phone,
        payload: enrichedPayload as Prisma.InputJsonValue,
      },
    });
    leadId = lead.id;
  } catch (err) {
    console.error('[leads] failed to persist submission', err);
    // Don't hard-fail the request just because storage failed — GHL/email
    // may still succeed and the user still needs a response.
  }

  const [ghlResult, emailResult] = await Promise.allSettled([
    sendToGHL(enrichedPayload),
    sendNotificationEmail({ subject: input.emailSubject, html: input.emailHtml }),
  ]);

  const ghlSynced = ghlResult.status === 'fulfilled' && ghlResult.value === true;
  const emailSent = emailResult.status === 'fulfilled' && emailResult.value === true;

  if (leadId) {
    try {
      await prisma.lead.update({ where: { id: leadId }, data: { ghlSynced, emailSent } });
    } catch (err) {
      console.error('[leads] failed to update delivery flags', err);
    }
  }

  if (!leadId && !ghlSynced && !emailSent) {
    return { ok: false, error: 'Submission failed. Please try again.' };
  }

  return { ok: true };
}

export { LeadType };
