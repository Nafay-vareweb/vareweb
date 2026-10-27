import type { EmailSettings } from '@/lib/server/settings';
import { renderEmailLayout, safeUrl } from '@/lib/server/email/layout';
import { interpolate, renderTemplateBody, type TemplateVars } from '@/lib/server/email/templateEngine';
import { brandingFromSettings, firstNameOf, safeInline } from '@/lib/server/email/templates';

// Rendering for the newsletter drip (welcome-series steps, ongoing-cadence
// issues, and the double opt-in confirm email) — reuses the same layout +
// {{var}} templating engine the Automated Emails templates use, so admins
// editing step/issue content get identical syntax and output.

export interface NewsletterContent {
  subject: string;
  preheader: string | null;
  heading: string;
  body: string;
  ctaLabel: string | null;
  ctaUrl: string | null;
}

export interface RenderedNewsletterEmail {
  subject: string;
  html: string;
  text: string;
}

export function templateVarsForSubscriber(subscriber: { name: string | null; email: string }, settings: EmailSettings): TemplateVars {
  const name = safeInline(subscriber.name, 80);
  return {
    firstName: firstNameOf(name),
    name: name || 'there',
    email: safeInline(subscriber.email, 120),
    companyName: settings.companyName,
    supportEmail: settings.supportEmail,
    supportPhone: settings.supportPhone,
    businessHours: settings.businessHours,
    websiteUrl: settings.websiteUrl.replace(/\/+$/, ''),
  };
}

function renderContent(
  content: NewsletterContent,
  label: string,
  vars: TemplateVars,
  settings: EmailSettings,
  unsubscribeUrl: string
): RenderedNewsletterEmail {
  const body = renderTemplateBody(content.body, vars);
  const ctaUrlResolved = content.ctaUrl ? interpolate(content.ctaUrl, vars) : '';
  const ctaUrl = ctaUrlResolved ? safeUrl(ctaUrlResolved) : null;
  const ctaLabel = content.ctaLabel ? interpolate(content.ctaLabel, vars) : '';

  const { html, text } = renderEmailLayout({
    branding: brandingFromSettings(settings),
    preheader: content.preheader ? interpolate(content.preheader, vars) : '',
    label,
    heading: interpolate(content.heading, vars),
    bodyHtml: body.html,
    bodyText: body.text,
    cta: ctaUrl && ctaLabel ? { label: ctaLabel, url: ctaUrl } : null,
    signoff: `— The ${settings.companyName} team`,
    footerNote: "You're receiving this because you're subscribed to the Vareweb newsletter.",
    unsubscribeUrl,
  });

  return { subject: interpolate(content.subject, vars), html, text };
}

export function renderWelcomeStep(
  step: NewsletterContent,
  day: number,
  vars: TemplateVars,
  settings: EmailSettings,
  unsubscribeUrl: string
): RenderedNewsletterEmail {
  return renderContent(step, `Day ${day} of 7`, vars, settings, unsubscribeUrl);
}

export function renderIssue(
  issue: NewsletterContent,
  vars: TemplateVars,
  settings: EmailSettings,
  unsubscribeUrl: string
): RenderedNewsletterEmail {
  return renderContent(issue, 'Vareweb insights', vars, settings, unsubscribeUrl);
}

/**
 * The double opt-in email. Hardcoded (not admin-editable) — system chrome,
 * same tier as the confirmation/unsubscribe pages themselves rather than
 * authored marketing content.
 */
export function renderConfirmEmail(vars: TemplateVars, settings: EmailSettings, confirmUrl: string): RenderedNewsletterEmail {
  const body = renderTemplateBody(
    [
      'Hi {{firstName}},',
      "One last step — confirm you'd like to receive the Vareweb newsletter. You'll get a short 7-day starter series, then two emails a week after that.",
      "Didn't request this? Just ignore this email and you won't be subscribed.",
    ].join('\n\n'),
    vars
  );
  const { html, text } = renderEmailLayout({
    branding: brandingFromSettings(settings),
    preheader: 'Confirm your subscription to finish signing up.',
    label: 'Confirm your subscription',
    heading: 'Almost there',
    bodyHtml: body.html,
    bodyText: body.text,
    cta: { label: 'Confirm subscription', url: confirmUrl },
    signoff: `— The ${settings.companyName} team`,
  });
  return { subject: `Confirm your subscription to ${settings.companyName} insights`, html, text };
}
