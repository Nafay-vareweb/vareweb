import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { submitLead, LeadType } from '@/lib/server/leads';
import { generateEmailHTML } from '@/lib/email';
import { renderFields } from '@/lib/server/emailTemplates';

const schema = z
  .object({
    email: z.string().trim().email(),
    serviceType: z.string().trim().optional(),
    message: z.string().trim().optional(),
  })
  .passthrough(); // formHandlers also injects event_id/fbp/fbc/event_source_url for Meta CAPI

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid email.' }, { status: 400 });
  }

  const data = parsed.data;

  const emailHtml = generateEmailHTML(
    'New Newsletter Subscription',
    renderFields([['Email', data.email]])
  );

  const result = await submitLead({
    type: LeadType.NEWSLETTER,
    email: data.email,
    payload: data,
    emailSubject: `New Newsletter Subscriber: ${data.email}`,
    emailHtml,
  }, req);

  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}
