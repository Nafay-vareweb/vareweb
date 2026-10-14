// Client-safe lead vocabulary — imported by the admin and portal lead
// workspaces, the dashboards, and the server lead routes alike, so a status
// or label only ever needs changing here. (Server-only lead logic lives in
// src/lib/server/leads.ts.)

export const LEAD_TYPES = ['CONTACT', 'APPOINTMENT', 'NEWSLETTER', 'MOCKUP', 'CAREER'] as const;
export type LeadTypeId = (typeof LEAD_TYPES)[number];

export const LEAD_TYPE_META: Record<LeadTypeId, { label: string; formName: string; seriesVar: string }> = {
  CONTACT: { label: 'Contact', formName: 'Contact form', seriesVar: '--series-1' },
  APPOINTMENT: { label: 'Consultation', formName: 'Consultation booking', seriesVar: '--series-2' },
  NEWSLETTER: { label: 'Newsletter', formName: 'Newsletter signup', seriesVar: '--series-3' },
  MOCKUP: { label: 'Mockup', formName: 'Free mockup request', seriesVar: '--series-4' },
  CAREER: { label: 'Career', formName: 'Job application', seriesVar: '--series-5' },
};

export function leadTypeLabel(type: string): string {
  return LEAD_TYPE_META[type as LeadTypeId]?.label ?? type;
}

// Pipeline order matters: dashboards and the status chart read it as
// "further along". 'won' is a legacy synonym of 'converted' that older
// admin data may still carry — kept valid, grouped with converted in
// analytics. 'fake' is shown as "Spam".
export const LEAD_STATUSES = [
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'qualified', label: 'Qualified' },
  { id: 'converted', label: 'Converted' },
  { id: 'won', label: 'Won' },
  { id: 'lost', label: 'Lost' },
  { id: 'fake', label: 'Spam' },
] as const;

export type LeadStatusId = (typeof LEAD_STATUSES)[number]['id'];
export const LEAD_STATUS_IDS = LEAD_STATUSES.map((s) => s.id) as [LeadStatusId, ...LeadStatusId[]];

// Statuses offered in the picker. 'won' stays valid for existing rows but
// isn't offered for new changes (it duplicates 'converted').
export const SELECTABLE_LEAD_STATUSES = LEAD_STATUSES.filter((s) => s.id !== 'won');

// No follow-up is expected once a lead reaches one of these.
export const TERMINAL_LEAD_STATUSES: LeadStatusId[] = ['converted', 'won', 'lost', 'fake'];
export const CONVERTED_STATUSES: LeadStatusId[] = ['converted', 'won'];

export function leadStatusLabel(status: string): string {
  return LEAD_STATUSES.find((s) => s.id === status)?.label ?? status.charAt(0).toUpperCase() + status.slice(1);
}

export function isLeadStatus(value: unknown): value is LeadStatusId {
  return typeof value === 'string' && (LEAD_STATUS_IDS as string[]).includes(value);
}

// ── Payload fields ────────────────────────────────────────────────────

// Tracking/diagnostic keys the form pipeline attaches (Meta CAPI match
// parameters, request metadata). Never shown as "form fields" and never
// copied to the clipboard; event_source_url is surfaced separately as
// "Submitted from".
export const INTERNAL_PAYLOAD_KEYS = new Set([
  'event_id',
  'fbp',
  'fbc',
  'event_source_url',
  'client_ip_address',
  'client_user_agent',
]);

// Keys already represented by the lead's top-level columns.
const IDENTITY_KEYS = new Set(['name', 'fullName', 'email', 'phone']);

// Long free-text fields rendered as their own section rather than a line.
const MESSAGE_KEYS = ['message', 'coverLetter'] as const;

const FIELD_LABELS: Record<string, string> = {
  company: 'Company',
  business: 'Company',
  serviceType: 'Service Type',
  selectedPackage: 'Selected Package',
  selectedPrice: 'Selected Price',
  preferredDate: 'Preferred Date',
  preferredTime: 'Preferred Time',
  businessDescription: 'Business Description',
  websitePurpose: 'Website Purpose',
  existingWebsite: 'Existing Website',
  targetAudience: 'Target Audience',
  primaryAction: 'Primary Action',
  pagesNeeded: 'Pages Needed',
  contentReady: 'Content Ready',
  brandGuide: 'Brand Guide',
  referenceWebsites: 'Reference Websites',
  designStyle: 'Design Style',
  graphicsNeeded: 'Graphics Needed',
  socialMedia: 'Social Media',
  additionalInfo: 'Additional Info',
  howFoundUs: 'How They Found Us',
  position: 'Position',
  portfolioUrl: 'Portfolio URL',
  linkedinUrl: 'LinkedIn URL',
  experience: 'Experience',
  education: 'Education',
  skills: 'Skills',
  coverLetter: 'Cover Letter',
  message: 'Message',
};

export function humanizeFieldKey(key: string): string {
  if (FIELD_LABELS[key]) return FIELD_LABELS[key];
  const spaced = key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

export function formatFieldValue(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) return value.map(formatFieldValue).filter(Boolean).join(', ');
  try {
    return JSON.stringify(value);
  } catch {
    return '';
  }
}

export interface LeadLike {
  id: string;
  type: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  status: string;
  createdAt: string;
  followUpAt?: string | null;
  assignedTo?: { id: string; name: string } | null;
  payload: Record<string, unknown>;
}

export interface LeadFieldEntry {
  key: string;
  label: string;
  value: string;
}

/** Company/business name wherever the submitting form put it. */
export function leadCompany(lead: Pick<LeadLike, 'payload'>): string {
  return formatFieldValue(lead.payload.company ?? lead.payload.business);
}

/**
 * Splits a submission into the pieces every lead view (detail panel,
 * clipboard export) renders: custom form fields, the free-text message
 * sections, and the page it was submitted from. Adapts to whatever keys a
 * given form actually stored — nothing here is per-form.
 */
export function describeLeadPayload(lead: Pick<LeadLike, 'payload'>): {
  fields: LeadFieldEntry[];
  messages: LeadFieldEntry[];
  sourceUrl: string;
} {
  const payload = lead.payload ?? {};
  const fields: LeadFieldEntry[] = [];
  const messages: LeadFieldEntry[] = [];

  for (const [key, raw] of Object.entries(payload)) {
    if (INTERNAL_PAYLOAD_KEYS.has(key) || IDENTITY_KEYS.has(key)) continue;
    if (key === 'company' || key === 'business') continue; // shown as a core field
    const value = formatFieldValue(raw);
    if (!value) continue;
    const entry = { key, label: humanizeFieldKey(key), value };
    if ((MESSAGE_KEYS as readonly string[]).includes(key)) messages.push(entry);
    else fields.push(entry);
  }

  const sourceUrl = formatFieldValue(payload.event_source_url);
  return { fields, messages, sourceUrl };
}

function inquiryTypeLabel(lead: LeadLike): string {
  const meta = LEAD_TYPE_META[lead.type as LeadTypeId];
  const formName = meta?.formName ?? lead.type;
  const serviceType = formatFieldValue(lead.payload.serviceType);
  return serviceType && serviceType.toLowerCase() !== formName.toLowerCase() ? `${formName} — ${serviceType}` : formName;
}

export function formatLeadDate(iso: string | null | undefined, opts: Intl.DateTimeFormatOptions = {}): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    ...opts,
  });
}

/**
 * The "Copy Details" export: every legitimate field the person submitted,
 * neatly labeled, multiline values preserved. Tracking identifiers, IP
 * addresses and user agents are deliberately excluded.
 */
export function formatLeadForClipboard(lead: LeadLike): string {
  const { fields, messages, sourceUrl } = describeLeadPayload(lead);
  const fullName = lead.name || formatFieldValue(lead.payload.fullName) || formatFieldValue(lead.payload.name);
  const company = leadCompany(lead);

  const lines: string[] = ['Lead Details'];
  const push = (label: string, value: string | null | undefined) => {
    lines.push(`${label}: ${value && value.trim() ? value.trim() : '—'}`);
  };

  push('Full Name', fullName);
  push('Email', lead.email);
  push('Phone', lead.phone);
  if (company) push('Company', company);
  push('Inquiry Type', inquiryTypeLabel(lead));
  push('Submission Date', formatLeadDate(lead.createdAt));
  push('Status', leadStatusLabel(lead.status));
  if (lead.assignedTo) push('Assigned To', lead.assignedTo.name);
  if (lead.followUpAt) push('Follow-up', formatLeadDate(lead.followUpAt));

  if (fields.length > 0) {
    lines.push('', 'Additional Form Fields:');
    for (const f of fields) {
      // Indent continuation lines so a multiline answer stays visually
      // attached to its label when pasted into a doc or CRM note.
      const [first, ...rest] = f.value.split(/\r?\n/);
      lines.push(`${f.label}: ${first}`);
      for (const line of rest) lines.push(`  ${line}`);
    }
  }

  for (const m of messages) {
    lines.push('', `${m.label}:`, m.value.replace(/\r\n/g, '\n'));
  }

  if (sourceUrl) {
    lines.push('', `Submitted From: ${sourceUrl}`);
  }
  lines.push(`Lead ID: ${lead.id}`);

  return lines.join('\n');
}

/**
 * Clipboard write with a fallback for browsers/contexts where the async
 * Clipboard API is unavailable (plain-http admin URLs, older Safari, denied
 * permission). Resolves true only if the text was actually copied.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fall through to the legacy path
    }
  }
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-1000px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  const selection = document.getSelection();
  const previousRange = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  if (previousRange && selection) {
    selection.removeAllRanges();
    selection.addRange(previousRange);
  }
  return ok;
}
