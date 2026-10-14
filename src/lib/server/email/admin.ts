import { z } from 'zod';
import { getSetting } from '@/lib/server/settings';
import { safeUrl } from '@/lib/server/email/layout';
import { interpolate, validateTemplate } from '@/lib/server/email/templateEngine';
import {
  TEMPLATE_DEFINITIONS,
  renderAutoReply,
  sampleVars,
  type AutoReplyTemplateKey,
  type TemplateContent,
} from '@/lib/server/email/templates';

// Validation + preview rendering shared by the template editor routes.

export const templateContentSchema = z.object({
  subject: z.string().trim().min(1, 'Subject is required.').max(200),
  preheader: z.string().trim().max(200).default(''),
  heading: z.string().trim().min(1, 'Heading is required.').max(200),
  body: z.string().trim().min(1, 'Body is required.').max(10_000),
  ctaLabel: z.string().trim().max(60).default(''),
  ctaUrl: z.string().trim().max(500).default(''),
});

export function templateProblems(key: AutoReplyTemplateKey, content: TemplateContent, websiteUrl: string): string[] {
  const def = TEMPLATE_DEFINITIONS[key];
  const allowed = def.variables.map((v) => v.name);
  const problems: string[] = [];
  for (const [label, value] of [
    ['Subject', content.subject],
    ['Preview text', content.preheader],
    ['Heading', content.heading],
    ['Body', content.body],
    ['Button label', content.ctaLabel],
    ['Button link', content.ctaUrl],
  ] as const) {
    for (const p of validateTemplate(value ?? '', allowed)) problems.push(`${label}: ${p}`);
  }
  if (content.ctaUrl) {
    const resolved = interpolate(content.ctaUrl, { websiteUrl: websiteUrl.replace(/\/+$/, '') });
    if (!safeUrl(resolved)) problems.push('Button link: use a full https:// address, or start with {{websiteUrl}}/ for a page on your site.');
  }
  if (Boolean(content.ctaLabel) !== Boolean(content.ctaUrl)) problems.push('Button: give it both a label and a link, or leave both empty.');
  return problems;
}

export async function renderPreview(key: AutoReplyTemplateKey, content: TemplateContent) {
  const settings = await getSetting('email');
  const def = TEMPLATE_DEFINITIONS[key];
  const rendered = renderAutoReply(def, content, sampleVars(def, settings), settings);
  return { ...rendered, problems: templateProblems(key, content, settings.websiteUrl) };
}
