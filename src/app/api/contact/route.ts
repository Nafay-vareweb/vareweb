import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { submitLead, LeadType } from '@/lib/server/leads';
import { generateEmailHTML } from '@/lib/email';
import { renderFields } from '@/lib/server/emailTemplates';

// Also used by the "30% off" discount modal (AnimatedDiscountModal.tsx),
// which posts the same shape with a fixed serviceType/message.
const schema = z
  .object({
    name: z.string().trim().min(1),
    email: z.string().trim().email(),
    phone: z.string().trim().optional(),
    company: z.string().trim().optional(),
    serviceType: z.string().trim().optional(),
    message: z.string().trim().optional(),
    selectedPackage: z.string().trim().optional(),
    selectedPrice: z.string().trim().optional(),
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
    return NextResponse.json({ ok: false, error: 'Please fill in your name and a valid email.' }, { status: 400 });
  }

  const data = parsed.data;

  const emailHtml = generateEmailHTML(
    'New Contact Form Submission',
    renderFields([
      ['Name', data.name],
      ['Email', data.email],
      ['Phone', data.phone],
      ['Company', data.company],
      ['Service Type', data.serviceType],
      ['Selected Package', data.selectedPackage],
      ['Selected Price', data.selectedPrice],
      ['Message', data.message],
    ])
  );

  const result = await submitLead({
    type: LeadType.CONTACT,
    name: data.name,
    email: data.email,
    phone: data.phone,
    payload: data,
    emailSubject: `New Contact Form: ${data.name}`,
    emailHtml,
  }, req);

  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}
