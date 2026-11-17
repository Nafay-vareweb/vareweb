import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { submitLead, LeadType } from '@/lib/server/leads';
import { readJsonBody } from '@/lib/server/http';
import { emailField, formErrorMessage, nameField, phoneField } from '@/lib/server/fields';

const schema = z
  .object({
    fullName: nameField,
    email: emailField,
    phone: phoneField(), // the form marks it required
    businessDescription: z.string().trim().optional(),
    websitePurpose: z.array(z.string()).optional(),
    existingWebsite: z.string().trim().optional(),
    targetAudience: z.string().trim().optional(),
    primaryAction: z.array(z.string()).optional(),
    pagesNeeded: z.array(z.string()).optional(),
    contentReady: z.string().trim().optional(),
    brandGuide: z.string().trim().optional(),
    referenceWebsites: z.string().trim().optional(),
    designStyle: z.string().trim().optional(),
    graphicsNeeded: z.string().trim().optional(),
    socialMedia: z.string().trim().optional(),
    additionalInfo: z.string().trim().optional(),
    howFoundUs: z.string().trim().optional(),
  })
  .passthrough(); // formHandlers also injects `name` + `serviceType`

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
      type: LeadType.MOCKUP,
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
