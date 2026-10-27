import { z } from 'zod';

// Single source of truth for the fixed employee role set — imported by the
// admin role-assignment UI, the portal nav, and every role-gated route.
// LEAD_GENERATION/SALES (Leads), HR (job applications), CONTENT_WRITER/
// BLOG_POSTER (Blogs), PROMOTIONS (banners) and AUTOMATED_EMAILS (email
// templates) each unlock a portal feature; the rest are assignable tags
// ready to gate something later. Lives outside lib/server/ (unlike
// most of this project's HR helpers) because it's imported by client
// components (EmployeeForm, portal nav) as well as API routes.
export const EMPLOYEE_ROLES = [
  { id: 'SALES', label: 'Sales Team' },
  { id: 'DEVELOPMENT', label: 'Development Team' },
  { id: 'CONTENT_WRITER', label: 'Content Writer' },
  { id: 'BLOG_POSTER', label: 'Blog Poster' },
  { id: 'LEAD_GENERATION', label: 'Lead Generation' },
  { id: 'HR', label: 'HR' },
  { id: 'DESIGNING', label: 'Designing Team' },
  { id: 'PROMOTIONS', label: 'Promotions & Banners' },
  { id: 'AUTOMATED_EMAILS', label: 'Automated Emails' },
  { id: 'NEWSLETTER', label: 'Newsletter' },
] as const;

export type EmployeeRoleId = (typeof EMPLOYEE_ROLES)[number]['id'];

export const EMPLOYEE_ROLE_IDS = EMPLOYEE_ROLES.map((r) => r.id) as [EmployeeRoleId, ...EmployeeRoleId[]];
export const employeeRoleSchema = z.enum(EMPLOYEE_ROLE_IDS);

export const LEADS_ROLES: EmployeeRoleId[] = ['LEAD_GENERATION', 'SALES'];
// Job applications carry applicants' personal details (CV, education,
// contact info) — an HR matter, not a sales lead, so they're scoped to HR
// instead of riding along with the marketing lead pool.
export const CAREER_LEAD_ROLES: EmployeeRoleId[] = ['HR'];
export const BLOGS_ROLES: EmployeeRoleId[] = ['CONTENT_WRITER', 'BLOG_POSTER'];
export const CLIENTS_ROLES: EmployeeRoleId[] = ['DEVELOPMENT', 'DESIGNING'];
export const PROMO_BANNER_ROLES: EmployeeRoleId[] = ['PROMOTIONS'];
// Edit the confirmation-email templates, switch each one on/off and send
// yourself a test. Email settings, team alerts and the delivery log stay
// admin-only.
export const EMAIL_TEMPLATE_ROLES: EmployeeRoleId[] = ['AUTOMATED_EMAILS'];
// Manages the newsletter welcome series, the ongoing content queue, the
// subscriber list and the sequencer automation — admin-assigned, separate
// from AUTOMATED_EMAILS (which only covers the per-form confirmation templates).
export const NEWSLETTER_ROLES: EmployeeRoleId[] = ['NEWSLETTER'];

// Which form-submission types (Lead.type) an employee may see and work.
// Enforced server-side by every /api/portal/leads* route; the portal nav
// uses the same function so the UI never offers what the API would refuse.
export function allowedLeadTypesForRoles(roles: unknown): Array<'CONTACT' | 'APPOINTMENT' | 'NEWSLETTER' | 'MOCKUP' | 'CAREER'> {
  const types: Array<'CONTACT' | 'APPOINTMENT' | 'NEWSLETTER' | 'MOCKUP' | 'CAREER'> = [];
  if (hasAnyRole(roles, LEADS_ROLES)) types.push('CONTACT', 'APPOINTMENT', 'NEWSLETTER', 'MOCKUP');
  if (hasAnyRole(roles, CAREER_LEAD_ROLES)) types.push('CAREER');
  return types;
}

export function roleLabel(id: string): string {
  return EMPLOYEE_ROLES.find((r) => r.id === id)?.label ?? id;
}

// Employee.roles is a Json column — parse it defensively rather than trust
// its shape blindly (e.g. if it's ever null/malformed from a manual DB edit).
export function parseRoles(raw: unknown): EmployeeRoleId[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((r): r is EmployeeRoleId => typeof r === 'string' && (EMPLOYEE_ROLE_IDS as string[]).includes(r));
}

export function hasAnyRole(roles: unknown, allowed: EmployeeRoleId[]): boolean {
  const parsed = parseRoles(roles);
  return allowed.some((r) => parsed.includes(r));
}
