import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { submitLead, LeadType } from '@/lib/server/leads';
import { readJsonBody } from '@/lib/server/http';
import { emailField, formErrorMessage } from '@/lib/server/fields';

const schema = z
  .object({
    email: emailField,
    serviceType: z.string().trim().optional(),
    message: z.string().trim().optional(),
  })
  .passthrough(); // formHandlers also injects event_id/fbp/fbc/event_source_url for Meta CAPI

export async function POST(req: NextRequest) {
  const read = await readJsonBody(req);
  if (!read.ok) return NextResponse.json({ ok: false, error: read.error }, { status: read.status });
  const body = read.data;

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: formErrorMessage(parsed.error, 'Please enter a valid email.') }, { status: 400 });
  }

  const data = parsed.data;

  // The internal alert and this form's own confirmation email are rendered
  // and queued centrally (src/lib/server/leads.ts → src/lib/server/email/).
  const result = await submitLead(
    {
      type: LeadType.NEWSLETTER,
      email: data.email,
      payload: data,
    },
    req
  );

  const { status, ...response } = result;
  return NextResponse.json(response, { status: status ?? (result.ok ? 200 : 500) });
}
