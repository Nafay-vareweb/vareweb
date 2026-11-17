import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { submitLead, LeadType } from '@/lib/server/leads';
import { readJsonBody } from '@/lib/server/http';
import { emailField, formErrorMessage, nameField, phoneField } from '@/lib/server/fields';

const schema = z
  .object({
    position: z.string().trim().max(200).optional(),
    fullName: nameField,
    email: emailField,
    phone: phoneField(), // the form marks it required
    portfolioUrl: z.string().trim().optional(),
    linkedinUrl: z.string().trim().optional(),
    experience: z.string().trim().optional(),
    education: z.string().trim().optional(),
    skills: z.string().trim().optional(),
    coverLetter: z.string().trim().optional(),
  })
  .passthrough(); // formHandlers also injects event_id/fbp/fbc/event_source_url for Meta CAPI

export async function POST(req: NextRequest) {
  const read = await readJsonBody(req);
  if (!read.ok) return NextResponse.json({ ok: false, error: read.error }, { status: read.status });
  const body = read.data;

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: formErrorMessage(parsed.error, 'Please fill in your name, a valid email and your phone number.') },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // The internal alert and this form's own confirmation email are rendered
  // and queued centrally (src/lib/server/leads.ts → src/lib/server/email/).
  const result = await submitLead(
    {
      type: LeadType.CAREER,
      name: data.fullName,
      email: data.email,
      phone: data.phone,
      payload: data,
    },
    req
  );

  const { status, ...response } = result;
  return NextResponse.json(response, { status: status ?? (result.ok ? 200 : 500) });
}
