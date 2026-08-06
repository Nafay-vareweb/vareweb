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
    portfolioUrl: z.string().trim().optional(),
    linkedinUrl: z.string().trim().optional(),
    experience: z.string().trim().optional(),
    education: z.string().trim().optional(),
    skills: z.string().trim().optional(),
    coverLetter: z.string().trim().optional(),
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
    'New Career Application',
    renderFields([
      ['Full Name', data.fullName],
      ['Email', data.email],
      ['Phone', data.phone],
      ['Portfolio URL', data.portfolioUrl],
      ['LinkedIn URL', data.linkedinUrl],
      ['Experience', data.experience],
      ['Education', data.education],
      ['Skills', data.skills],
      ['Cover Letter', data.coverLetter],
    ])
  );

  const result = await submitLead({
    type: LeadType.CAREER,
    name: data.fullName,
    email: data.email,
    phone: data.phone,
    payload: data,
    emailSubject: `New Career Application: ${data.fullName}`,
    emailHtml,
  }, req);

  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}
