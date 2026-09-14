import { z } from 'zod';

// Single source of truth for the fixed employee role set — imported by the
// admin role-assignment UI, the portal nav, and every role-gated route.
// Only LEAD_GENERATION/SALES and CONTENT_WRITER/BLOG_POSTER unlock a
// concrete portal feature today (Leads, Blogs); the rest are assignable
// tags ready to gate something later. Lives outside lib/server/ (unlike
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
] as const;

export type EmployeeRoleId = (typeof EMPLOYEE_ROLES)[number]['id'];

export const EMPLOYEE_ROLE_IDS = EMPLOYEE_ROLES.map((r) => r.id) as [EmployeeRoleId, ...EmployeeRoleId[]];
export const employeeRoleSchema = z.enum(EMPLOYEE_ROLE_IDS);

export const LEADS_ROLES: EmployeeRoleId[] = ['LEAD_GENERATION', 'SALES'];
export const BLOGS_ROLES: EmployeeRoleId[] = ['CONTENT_WRITER', 'BLOG_POSTER'];
export const CLIENTS_ROLES: EmployeeRoleId[] = ['DEVELOPMENT', 'DESIGNING'];
export const PROMO_BANNER_ROLES: EmployeeRoleId[] = ['PROMOTIONS'];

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
