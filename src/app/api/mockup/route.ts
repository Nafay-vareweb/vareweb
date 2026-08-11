import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { submitLead, LeadType } from '@/lib/server/leads';
import { generateEmailHTML } from '@/lib/email';
import { renderFields } from '@/lib/server/emailTemplates';

const schema = z
  .object({
    fullName: z.string().trim().min(1),
    email: z.string().trim().email(),
    phone: z.string().trim().optional(),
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
  const listField = (v?: string[]) => (v && v.length ? v.join(', ') : undefined);

  const emailHtml = generateEmailHTML(
    'New Free Mockup Request',
    renderFields([
      ['Full Name', data.fullName],
      ['Email', data.email],
      ['Phone', data.phone],
      ['Business Description', data.businessDescription],
      ['Website Purpose', listField(data.websitePurpose)],
      ['Existing Website', data.existingWebsite],
      ['Target Audience', data.targetAudience],
      ['Primary Action', listField(data.primaryAction)],
      ['Pages Needed', listField(data.pagesNeeded)],
      ['Content Ready', data.contentReady],
      ['Brand Guide', data.brandGuide],
      ['Reference Websites', data.referenceWebsites],
      ['Design Style', data.designStyle],
      ['Graphics Needed', data.graphicsNeeded],
      ['Social Media', data.socialMedia],
      ['Additional Info', data.additionalInfo],
      ['How They Found Us', data.howFoundUs],
    ])
  );

  const result = await submitLead({
    type: LeadType.MOCKUP,
    name: data.fullName,
    email: data.email,
    phone: data.phone,
    payload: data,
    emailSubject: `New Free Mockup Request: ${data.fullName}`,
    emailHtml,
  }, req);

  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}
