import { z } from 'zod';

// Single source of truth for Client Portal validation and display —
// imported by client/admin/employee UI and every route that reads or
// writes ClientProject/ClientPage/ClientPageSection/ClientCredential.

// ── Project lifecycle ──────────────────────────────────────────────────────
// Shown as a status badge in both the admin and client portal. Shaped like
// EMPLOYEE_ROLES (src/lib/roles.ts): id+label pairs, one definition.
export const PROJECT_STATUSES = [
  { id: 'DISCOVERY', label: 'Discovery', color: 'bg-gray-100 text-gray-700 dark:bg-gray-500/10 dark:text-gray-400' },
  { id: 'CONTENT_COLLECTION', label: 'Content Collection', color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' },
  { id: 'DESIGN', label: 'Design', color: 'bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400' },
  { id: 'DEVELOPMENT', label: 'Development', color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400' },
  { id: 'REVIEW', label: 'Review', color: 'bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400' },
  { id: 'LAUNCHED', label: 'Launched', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' },
  { id: 'MAINTENANCE', label: 'Maintenance', color: 'bg-teal-100 text-teal-700 dark:bg-teal-500/10 dark:text-teal-400' },
] as const;

export type ProjectStatusId = (typeof PROJECT_STATUSES)[number]['id'];
const PROJECT_STATUS_IDS = PROJECT_STATUSES.map((s) => s.id) as [ProjectStatusId, ...ProjectStatusId[]];

export function projectStatusLabel(id: string): string {
  return PROJECT_STATUSES.find((s) => s.id === id)?.label ?? id;
}
export function projectStatusColor(id: string): string {
  return PROJECT_STATUSES.find((s) => s.id === id)?.color ?? 'bg-gray-100 text-gray-700';
}
export function projectStatusIndex(id: string): number {
  return PROJECT_STATUSES.findIndex((s) => s.id === id);
}

// ── Website Form option lists (admin-only write, client read-only) ─────────
// Lifted from the pre-sale Mockup Request form (src/app/mockup/page.tsx) —
// this is a record of what the client already told us, transcribed/managed
// by admin, not a form the client fills out again in the portal.
export const WEBSITE_PURPOSE_OPTIONS = [
  'Brand Presence',
  'Showcase Services / Portfolio',
  'Generate Leads / Customer Inquiries',
  'Provide Information / Resources',
  'Sell Service / Products',
  'Other',
] as const;

export const PRIMARY_ACTION_OPTIONS = [
  'Contact you',
  'Book an Appointment / Reservation',
  'Sign up for Newsletter',
  'Download Brochure / File',
  'Other',
] as const;

export const DESIGN_STYLE_OPTIONS = ['Modern', 'Minimal', 'Professional / Corporate', 'Creative / Bold', 'Other'] as const;

export const CONTENT_READY_OPTIONS = [
  'Yes, all content is ready',
  'Some content is ready, need help completing',
  'No, I need help with all content',
  'Other',
] as const;

export const GRAPHICS_NEEDED_OPTIONS = [
  'I will provide my own images',
  'I need help sourcing stock images',
  'I need custom graphics',
] as const;

// ── Social links (client-editable, structured per platform) ────────────────
// Icons live in the UI layer (lucide-react), not here — this file stays
// framework-icon-free. lucide ships real brand glyphs for these five;
// anything else uses a generic link icon in the UI.
export const SOCIAL_PLATFORMS = [
  { id: 'facebook', label: 'Facebook' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'twitter', label: 'Twitter / X' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'pinterest', label: 'Pinterest' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'other', label: 'Other' },
] as const;
export type SocialPlatformId = (typeof SOCIAL_PLATFORMS)[number]['id'];
// NOT z.record(z.enum(...), ...) — with an enum key schema Zod treats that as
// an exhaustive record requiring every platform key present, so submitting
// just e.g. {facebook: '...'} would fail validation. Every key needs to be
// independently optional since a client fills these in one at a time.
export const socialLinksSchema = z.object(
  Object.fromEntries(SOCIAL_PLATFORMS.map((p) => [p.id, z.string().trim().max(500).optional()]))
) as z.ZodObject<Record<SocialPlatformId, z.ZodOptional<z.ZodString>>>;

// ── ClientProject validation ────────────────────────────────────────────────
// Full shape — used for admin's PATCH (can write everything). The client's
// PATCH route validates against clientEditableProjectSchema instead (a
// .pick() of just the operational fields below), so the Website Form fields
// and `status` are structurally impossible for a client request to change,
// not just UI-hidden.
export const clientProjectSchema = z.object({
  // Website Form (admin-only write)
  businessDescription: z.string().trim().max(4000).optional(),
  websitePurpose: z.array(z.string()).optional(),
  targetAudience: z.string().trim().max(2000).optional(),
  primaryAction: z.array(z.string()).optional(),
  contentReadyStatus: z.string().trim().max(200).optional(),
  designStyle: z.string().trim().max(200).optional(),
  graphicsNeeded: z.string().trim().max(200).optional(),
  brandGuidelinesNote: z.string().trim().max(4000).optional(),
  // Operational (client-editable)
  existingWebsite: z.string().trim().max(500).optional(),
  socialLinks: socialLinksSchema.optional(),
  referenceWebsites: z.string().trim().max(2000).optional(),
  timeline: z.string().trim().max(200).optional(),
  budgetRange: z.string().trim().max(200).optional(),
  additionalNotes: z.string().trim().max(4000).optional(),
  status: z.enum(PROJECT_STATUS_IDS).optional(),
});

export const clientEditableProjectSchema = clientProjectSchema.pick({
  existingWebsite: true,
  socialLinks: true,
  referenceWebsites: true,
  timeline: true,
  budgetRange: true,
  additionalNotes: true,
});

// ── Pages / Sections ────────────────────────────────────────────────────────
export const SUGGESTED_PAGE_NAMES = ['Home', 'About Us', 'Services', 'Products', 'Portfolio', 'FAQs', 'Contact'] as const;
export const SUGGESTED_SECTION_LABELS = ['Hero', 'About', 'Services', 'Testimonials', 'Gallery', 'Call to Action', 'FAQ'] as const;

export const clientPageSchema = z.object({
  name: z.string().trim().min(1, 'Page name is required.').max(120),
  colorPalette: z.string().trim().max(1000).optional(),
});
export const clientPagePatchSchema = clientPageSchema.partial();

export const clientSectionSchema = z.object({
  label: z.string().trim().min(1, 'Section name is required.').max(120),
  content: z.string().trim().max(20000).optional(),
  order: z.number().int().min(0).optional(),
});
export const clientSectionPatchSchema = clientSectionSchema.partial();

// ── Credentials ──────────────────────────────────────────────────────────
export const SUGGESTED_CREDENTIAL_LABELS = [
  'Domain Registrar',
  'Hosting / cPanel',
  'Email Hosting',
  'WordPress Admin',
  'CRM (GoHighLevel / HubSpot / etc.)',
  'Google Analytics',
  'Google Search Console',
  'Meta Business Manager',
  'Payment Gateway',
  'Other API / Platform',
] as const;

// What Admin can write — full control, including whether an item is needed.
export const adminCredentialSchema = z.object({
  label: z.string().trim().min(1, 'Label is required.').max(200),
  isNeeded: z.boolean().optional(),
  username: z.string().trim().max(500).optional(),
  password: z.string().max(2000).optional(),
  notes: z.string().trim().max(2000).optional(),
});
export const adminCredentialPatchSchema = adminCredentialSchema.partial();

// What a Client can write: either fill in values on an existing (needed)
// item admin created (username/password/notes only), or add a fully custom
// item of their own (label required too, always isNeeded=true, addedBy CLIENT
// — enforced server-side, not exposed as a field here).
export const clientCredentialValueSchema = z.object({
  username: z.string().trim().max(500).optional(),
  password: z.string().max(2000).optional(),
  notes: z.string().trim().max(2000).optional(),
});
export const clientCredentialCreateSchema = clientCredentialValueSchema.extend({
  label: z.string().trim().min(1, 'Label is required.').max(200),
});

// ── Update replies ─────────────────────────────────────────────────────
export const updateReplySchema = z.object({
  message: z.string().trim().min(1, 'Message is required.').max(4000),
});
