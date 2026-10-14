import { prisma } from '@/lib/prisma';
import { DISCOUNT_SERVICE_TYPE } from '@/lib/forms';
import type { EmailSettings } from '@/lib/server/settings';
import { renderEmailLayout, safeUrl, type EmailBranding } from '@/lib/server/email/layout';
import { interpolate, renderTemplateBody, type TemplateVars } from '@/lib/server/email/templateEngine';

// Confirmation emails, one per form purpose. Defaults live here so every
// form works with zero configuration; an EmailTemplate row (written by the
// admin editor) overrides the editable fields of one template.

export const AUTO_REPLY_TEMPLATE_KEYS = [
  'contact.general',
  'contact.quote',
  'contact.discount',
  'appointment',
  'newsletter',
  'mockup',
  'career',
] as const;

export type AutoReplyTemplateKey = (typeof AUTO_REPLY_TEMPLATE_KEYS)[number];

export function isAutoReplyTemplateKey(value: unknown): value is AutoReplyTemplateKey {
  return typeof value === 'string' && (AUTO_REPLY_TEMPLATE_KEYS as readonly string[]).includes(value);
}

export interface TemplateContent {
  subject: string;
  preheader: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaUrl: string;
}

export interface TemplateVariable {
  name: string;
  description: string;
  sample: string;
}

export interface TemplateDefinition {
  key: AutoReplyTemplateKey;
  name: string;
  /** Where on the site this form lives — shown in the admin editor. */
  form: string;
  description: string;
  /** Small uppercase label in the email header. */
  label: string;
  variables: TemplateVariable[];
  /** Structured, non-free-text fields echoed back to the sender. */
  summary?: { title: string; fields: Array<{ label: string; variable: string }> };
  footerNote: string;
  defaults: TemplateContent;
}

const COMMON_VARIABLES: TemplateVariable[] = [
  { name: 'firstName', description: "Sender's first name (falls back to “there”)", sample: 'Jordan' },
  { name: 'name', description: "Sender's full name", sample: 'Jordan Smith' },
  { name: 'email', description: "Sender's email address", sample: 'jordan@example.com' },
  { name: 'companyName', description: 'Your company name (Email settings)', sample: 'Vareweb' },
  { name: 'supportEmail', description: 'Your support email (Email settings)', sample: 'contact@vareweb.com' },
  { name: 'supportPhone', description: 'Your phone number (Email settings)', sample: '+1 (469) 466-6031' },
  { name: 'businessHours', description: 'Your business hours (Email settings)', sample: 'Mon–Fri, 9am–6pm CST' },
  { name: 'websiteUrl', description: 'Your website address', sample: 'https://vareweb.com' },
];

const SIGNATURE_HELP = 'If anything is urgent, call us at {{supportPhone}} ({{businessHours}}) or just reply to this email.';

export const TEMPLATE_DEFINITIONS: Record<AutoReplyTemplateKey, TemplateDefinition> = {
  'contact.general': {
    key: 'contact.general',
    name: 'General inquiry',
    form: 'Contact form — /contact and the homepage contact section',
    description: 'Sent when someone sends a general question or project inquiry.',
    label: 'Inquiry received',
    variables: [
      ...COMMON_VARIABLES,
      { name: 'serviceType', description: 'Service they selected', sample: 'Web Design' },
      { name: 'company', description: 'Company name they entered', sample: 'Smith Plumbing' },
    ],
    summary: {
      title: 'Your inquiry',
      fields: [
        { label: 'Service', variable: 'serviceType' },
        { label: 'Company', variable: 'company' },
      ],
    },
    footerNote: "You're receiving this email because you contacted us through our website.",
    defaults: {
      subject: 'We received your message, {{firstName}}',
      preheader: 'A real person on our team will reply within one business day.',
      heading: 'Thanks for reaching out',
      body: [
        'Hi {{firstName}},',
        "Thanks for getting in touch with {{companyName}}. We've received your message and it's already with our team.",
        "Here's what happens next:\n- A real person reads every inquiry — you'll hear back from us within one business day.\n- If it looks like a good fit, we'll suggest a free strategy call to talk through your goals, timeline and budget.\n- If we're not the right team for the job, we'll tell you honestly.",
        SIGNATURE_HELP,
      ].join('\n\n'),
      ctaLabel: 'See our recent work',
      ctaUrl: '{{websiteUrl}}/portfolio',
    },
  },
  'contact.quote': {
    key: 'contact.quote',
    name: 'Package quote request',
    form: 'Contact form opened from the pricing page (a package was selected)',
    description: 'Sent when someone asks about a specific pricing package.',
    label: 'Quote request',
    variables: [
      ...COMMON_VARIABLES,
      { name: 'packageName', description: 'Package they selected', sample: 'Growth' },
      { name: 'packagePrice', description: 'Price shown for that package', sample: '$1,499' },
      { name: 'company', description: 'Company name they entered', sample: 'Smith Plumbing' },
    ],
    summary: {
      title: 'Your request',
      fields: [
        { label: 'Package', variable: 'packageName' },
        { label: 'Listed price', variable: 'packagePrice' },
        { label: 'Company', variable: 'company' },
      ],
    },
    footerNote: "You're receiving this email because you requested a quote on our website.",
    defaults: {
      subject: 'Your {{#packageName}}{{packageName}} {{/packageName}}quote request is in',
      preheader: "We'll review your project and reply within one business day.",
      heading: 'Thanks for your quote request',
      body: [
        'Hi {{firstName}},',
        "We've received your request{{#packageName}} for the **{{packageName}}** package{{/packageName}}. Before we send anything over, we'll look at your details to make sure the package genuinely fits what you need.",
        "Here's what happens next:\n- We'll reply within one business day with any questions and a clear picture of scope and timeline.\n- Your quote will spell out exactly what's included, with no hidden fees.\n- If a different package would serve you better, we'll say so.",
        SIGNATURE_HELP,
      ].join('\n\n'),
      ctaLabel: 'Compare packages',
      ctaUrl: '{{websiteUrl}}/pricing',
    },
  },
  'contact.discount': {
    key: 'contact.discount',
    name: 'Discount offer claim',
    form: '30% off pop-up offer',
    description: 'Sent when someone claims the 30% discount from the site pop-up.',
    label: 'Offer claimed',
    variables: [...COMMON_VARIABLES, { name: 'company', description: 'Company name they entered', sample: 'Smith Plumbing' }],
    footerNote: "You're receiving this email because you claimed an offer on our website.",
    defaults: {
      subject: "We've received your 30% discount request, {{firstName}}",
      preheader: "We'll be in touch within one business day to talk about your project.",
      heading: 'Your discount request is in',
      body: [
        'Hi {{firstName}},',
        "Thanks for claiming our 30% offer. We've noted it against your request, and a member of our team will contact you within one business day to learn about your project and confirm how the discount applies.",
        'To help us prepare, feel free to reply with:\n- A link to your current website, if you have one\n- What you would like the new site to achieve\n- Your ideal timeline',
        SIGNATURE_HELP,
      ].join('\n\n'),
      ctaLabel: 'Explore our services',
      ctaUrl: '{{websiteUrl}}/services',
    },
  },
  appointment: {
    key: 'appointment',
    name: 'Consultation booking',
    form: 'Booking calendar on /contact',
    description: 'Sent when someone requests a consultation time.',
    label: 'Consultation request',
    variables: [
      ...COMMON_VARIABLES,
      { name: 'preferredDate', description: 'Requested date, written out', sample: 'Thursday, October 15, 2026' },
      { name: 'preferredTime', description: 'Requested time slot', sample: '2:00 PM' },
      { name: 'serviceType', description: 'Service they want to discuss', sample: 'Web Design' },
    ],
    summary: {
      title: 'Your request',
      fields: [
        { label: 'Requested date', variable: 'preferredDate' },
        { label: 'Requested time', variable: 'preferredTime' },
        { label: 'Topic', variable: 'serviceType' },
      ],
    },
    footerNote: "You're receiving this email because you requested a consultation on our website.",
    defaults: {
      subject: "We've received your consultation request, {{firstName}}",
      preheader: "We'll confirm your consultation time within one business day.",
      heading: 'Your consultation request is in',
      body: [
        'Hi {{firstName}},',
        "Thanks for booking time with {{companyName}}.{{#preferredDate}} You asked for {{preferredDate}}{{#preferredTime}} at {{preferredTime}}{{/preferredTime}}.{{/preferredDate}} We'll confirm the exact time by email within one business day — if that slot is taken, we'll offer the closest alternatives.",
        'The call is a relaxed, no-pressure conversation. To get the most out of it, it helps to have:\n- Your current website (if you have one) and a couple of sites you like\n- The main goal for the project — more leads, online sales, bookings\n- A rough timeline and budget range',
        'Need to reschedule or add details? Just reply to this email.',
      ].join('\n\n'),
      ctaLabel: 'See our recent work',
      ctaUrl: '{{websiteUrl}}/portfolio',
    },
  },
  newsletter: {
    key: 'newsletter',
    name: 'Newsletter subscription',
    form: 'Newsletter signup — footer and /newsletter',
    description: 'Confirms a newsletter subscription.',
    label: 'Subscription confirmed',
    variables: [...COMMON_VARIABLES],
    footerNote: "You're receiving this email because this address was subscribed to our newsletter on our website.",
    defaults: {
      subject: "You're subscribed to {{companyName}} insights",
      preheader: 'Practical ideas on websites, SEO and growing online — only when we have something worth sharing.',
      heading: 'Welcome aboard',
      body: [
        'Hi {{firstName}},',
        "Thanks for subscribing. You'll receive practical ideas on web design, SEO and growing your business online — only when we have something genuinely worth sharing.",
        "Didn't sign up, or changed your mind? Reply to this email with “unsubscribe” and we'll remove you right away.",
      ].join('\n\n'),
      ctaLabel: 'Read the latest articles',
      ctaUrl: '{{websiteUrl}}/blogs',
    },
  },
  mockup: {
    key: 'mockup',
    name: 'Free mockup request',
    form: 'Free website mockup questionnaire — /mockup',
    description: 'Sent when someone requests a free website mockup.',
    label: 'Mockup request',
    variables: [
      ...COMMON_VARIABLES,
      { name: 'pagesNeeded', description: 'Pages they asked for', sample: 'Home, About, Services, Contact' },
      { name: 'designStyle', description: 'Design style they picked', sample: 'Modern & minimal' },
    ],
    summary: {
      title: 'Your brief',
      fields: [
        { label: 'Pages needed', variable: 'pagesNeeded' },
        { label: 'Design style', variable: 'designStyle' },
      ],
    },
    footerNote: "You're receiving this email because you requested a free mockup on our website.",
    defaults: {
      subject: 'Your free mockup request is in, {{firstName}}',
      preheader: "Our design team is reviewing your brief — we'll be in touch within one business day.",
      heading: "We're on your mockup",
      body: [
        'Hi {{firstName}},',
        "Thanks for telling us about your project. Our design team is reviewing your brief, and we'll reach out within one business day to confirm the details and let you know when to expect your mockup.",
        'If you have any of these ready, simply reply to this email with them attached:\n- Your logo and brand colors\n- Photos you would like to use\n- Links to a few websites you like',
      ].join('\n\n'),
      ctaLabel: 'See recent projects',
      ctaUrl: '{{websiteUrl}}/portfolio',
    },
  },
  career: {
    key: 'career',
    name: 'Job application',
    form: 'Careers application — /careers',
    description: 'Acknowledges a job application.',
    label: 'Application received',
    variables: [...COMMON_VARIABLES],
    footerNote: "You're receiving this email because you applied for a position on our website.",
    defaults: {
      subject: 'Thanks for applying to {{companyName}}, {{firstName}}',
      preheader: 'Your application has been received — our hiring team reviews every one personally.',
      heading: 'Application received',
      body: [
        'Hi {{firstName}},',
        "Thank you for your interest in joining {{companyName}}. We've received your application, and our hiring team reviews every one personally.",
        "If your experience matches what we're looking for, we'll contact you to arrange next steps. We may not be able to reply to every applicant individually, but we do read every application — there's no need to apply again.",
      ].join('\n\n'),
      ctaLabel: 'Learn more about us',
      ctaUrl: '{{websiteUrl}}/about',
    },
  },
};

// ── Which template a submission gets ───────────────────────────────────

export function templateKeyForLead(type: string, payload: Record<string, unknown>): AutoReplyTemplateKey | null {
  switch (type) {
    case 'CONTACT':
      if (payload.serviceType === DISCOUNT_SERVICE_TYPE) return 'contact.discount';
      if (typeof payload.selectedPackage === 'string' && payload.selectedPackage.trim()) return 'contact.quote';
      return 'contact.general';
    case 'APPOINTMENT':
      return 'appointment';
    case 'NEWSLETTER':
      return 'newsletter';
    case 'MOCKUP':
      return 'mockup';
    case 'CAREER':
      return 'career';
    default:
      return null;
  }
}

// ── Variables from a submission ─────────────────────────────────────────

const URL_LIKE = /\b(?:https?:\/\/|www\.)\S+|\b[a-z0-9-]+\.(?:com|net|org|io|co|ru|xyz|info|biz|top|link|click)\b\S*/gi;

/**
 * Anything a visitor typed that we echo back in an automated email is
 * single-line, link-free and length-capped — otherwise the form becomes a
 * way to make our mail server deliver someone's spam links.
 */
export function safeInline(value: unknown, max = 80): string {
  if (typeof value !== 'string' && typeof value !== 'number') return '';
  return String(value)
    .replace(URL_LIKE, '')
    .replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, max);
}

function listValue(value: unknown, max = 160): string {
  if (Array.isArray(value)) return safeInline(value.filter((v) => typeof v === 'string').join(', '), max);
  return safeInline(value, max);
}

export function firstNameOf(name: string | null | undefined): string {
  const first = (name ?? '').trim().split(/\s+/)[0] ?? '';
  // Letters (any script), apostrophes, hyphens and periods only.
  const clean = first.replace(/[^\p{L}\p{M}'’.-]/gu, '').slice(0, 30);
  if (!clean) return 'there';
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

function formatPreferredDate(value: unknown): string {
  if (typeof value !== 'string') return '';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m) return safeInline(value, 40);
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12));
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function brandingFromSettings(settings: EmailSettings): EmailBranding {
  return {
    companyName: settings.companyName,
    supportEmail: settings.supportEmail,
    supportPhone: settings.supportPhone,
    address: settings.address,
    websiteUrl: settings.websiteUrl.replace(/\/+$/, ''),
  };
}

export function templateVarsForLead(
  lead: { name: string | null; email: string | null; payload: Record<string, unknown> },
  settings: EmailSettings
): TemplateVars {
  const p = lead.payload;
  const name = safeInline(lead.name ?? p.fullName ?? p.name, 80);
  const serviceType = p.serviceType === DISCOUNT_SERVICE_TYPE ? '' : safeInline(p.serviceType, 60);
  return {
    firstName: firstNameOf(name),
    name: name || 'there',
    email: safeInline(lead.email, 120),
    companyName: settings.companyName,
    supportEmail: settings.supportEmail,
    supportPhone: settings.supportPhone,
    businessHours: settings.businessHours,
    websiteUrl: settings.websiteUrl.replace(/\/+$/, ''),
    serviceType: /^(general inquiry|newsletter signup|free mockup request|appointment booking)$/i.test(serviceType) ? '' : serviceType,
    company: safeInline(p.company ?? p.business, 80),
    packageName: safeInline(p.selectedPackage, 60),
    packagePrice: safeInline(p.selectedPrice, 40),
    preferredDate: formatPreferredDate(p.preferredDate),
    preferredTime: safeInline(p.preferredTime, 20),
    pagesNeeded: listValue(p.pagesNeeded),
    designStyle: safeInline(p.designStyle, 60),
  };
}

export function sampleVars(def: TemplateDefinition, settings: EmailSettings): TemplateVars {
  const vars: TemplateVars = {};
  for (const v of def.variables) vars[v.name] = v.sample;
  vars.companyName = settings.companyName;
  vars.supportEmail = settings.supportEmail;
  vars.supportPhone = settings.supportPhone;
  vars.businessHours = settings.businessHours;
  vars.websiteUrl = settings.websiteUrl.replace(/\/+$/, '');
  return vars;
}

// ── Effective template (defaults + admin override) ──────────────────────

export interface EffectiveTemplate {
  definition: TemplateDefinition;
  content: TemplateContent;
  enabled: boolean;
  customized: boolean;
  updatedAt: string | null;
  updatedByName: string | null;
}

type TemplateRow = {
  enabled: boolean;
  subject: string;
  preheader: string | null;
  heading: string;
  body: string;
  ctaLabel: string | null;
  ctaUrl: string | null;
  updatedAt: Date;
  updatedByName: string | null;
};

const CONTENT_FIELDS = ['subject', 'preheader', 'heading', 'body', 'ctaLabel', 'ctaUrl'] as const;

/** True when two versions of a template's wording are identical. */
export function sameTemplateContent(a: TemplateContent, b: TemplateContent): boolean {
  return CONTENT_FIELDS.every((f) => (a[f] ?? '') === (b[f] ?? ''));
}

/** The effective template for a stored override row (or the built-in default when there is none). */
export function effectiveFromRow(definition: TemplateDefinition, row: TemplateRow | null | undefined): EffectiveTemplate {
  if (!row) {
    return { definition, content: definition.defaults, enabled: true, customized: false, updatedAt: null, updatedByName: null };
  }
  const content: TemplateContent = {
    subject: row.subject,
    preheader: row.preheader ?? '',
    heading: row.heading,
    body: row.body,
    ctaLabel: row.ctaLabel ?? '',
    ctaUrl: row.ctaUrl ?? '',
  };
  return {
    definition,
    content,
    enabled: row.enabled,
    // "Edited" means the wording differs from the built-in default — an
    // override row that only stores on/off doesn't count.
    customized: !sameTemplateContent(content, definition.defaults),
    updatedAt: row.updatedAt.toISOString(),
    updatedByName: row.updatedByName,
  };
}

export async function getEffectiveTemplate(key: AutoReplyTemplateKey): Promise<EffectiveTemplate> {
  return effectiveFromRow(TEMPLATE_DEFINITIONS[key], await prisma.emailTemplate.findUnique({ where: { key } }));
}

export async function listEffectiveTemplates(): Promise<EffectiveTemplate[]> {
  const rows = await prisma.emailTemplate.findMany();
  const byKey = new Map(rows.map((r) => [r.key, r]));
  return AUTO_REPLY_TEMPLATE_KEYS.map((key) => effectiveFromRow(TEMPLATE_DEFINITIONS[key], byKey.get(key)));
}

// ── Rendering ───────────────────────────────────────────────────────────

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

export function renderAutoReply(
  definition: TemplateDefinition,
  content: TemplateContent,
  vars: TemplateVars,
  settings: EmailSettings
): RenderedEmail {
  const body = renderTemplateBody(content.body, vars);
  const ctaUrlResolved = content.ctaUrl ? interpolate(content.ctaUrl, vars) : '';
  const ctaUrl = ctaUrlResolved ? safeUrl(ctaUrlResolved) : null;
  const ctaLabel = content.ctaLabel ? interpolate(content.ctaLabel, vars) : '';

  const summaryRows: Array<[string, string]> = (definition.summary?.fields ?? [])
    .map(({ label, variable }) => [label, vars[variable] ?? ''] as [string, string])
    .filter(([, value]) => value.trim().length > 0);

  const { html, text } = renderEmailLayout({
    branding: brandingFromSettings(settings),
    preheader: interpolate(content.preheader, vars),
    label: definition.label,
    heading: interpolate(content.heading, vars),
    bodyHtml: body.html,
    bodyText: body.text,
    cta: ctaUrl && ctaLabel ? { label: ctaLabel, url: ctaUrl } : null,
    summary: summaryRows.length > 0 && definition.summary ? { title: definition.summary.title, rows: summaryRows } : null,
    signoff: `— The ${settings.companyName} team`,
    footerNote: definition.footerNote,
  });

  return { subject: interpolate(content.subject, vars), html, text };
}
