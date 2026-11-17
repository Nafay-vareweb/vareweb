import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { submitLead, LeadType } from '@/lib/server/leads';
import { readJsonBody } from '@/lib/server/http';
import { emailField, formErrorMessage, nameField, phoneField } from '@/lib/server/fields';

// Also used by the "30% off" discount modal (AnimatedDiscountModal.tsx),
// which posts the same shape with a fixed serviceType/message.
const schema = z
  .object({
    name: nameField,
    email: emailField,
    phone: phoneField(), // required on every form that posts here
    company: z.string().trim().optional(),
    serviceType: z.string().trim().optional(),
    message: z.string().trim().optional(),
    selectedPackage: z.string().trim().optional(),
    selectedPrice: z.string().trim().optional(),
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
      type: LeadType.CONTACT,
      name: data.name,
      email: data.email,
      phone: data.phone,
      payload: data,
    },
    req
  );

  const { status, ...response } = result;
  return NextResponse.json(response, { status: status ?? (result.ok ? 200 : 500) });
}
