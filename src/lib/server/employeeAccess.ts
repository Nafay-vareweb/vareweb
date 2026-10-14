import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireEmployeeSession } from '@/lib/auth/employee-session';
import { allowedLeadTypesForRoles, hasAnyRole, type EmployeeRoleId } from '@/lib/roles';

// Deliberately NOT added to src/lib/auth/employee-session.ts (which stays
// Edge-safe for src/proxy.ts) — this touches Prisma, so it can only run in
// the Node runtime individual route handlers use.
//
// Re-reads roles fresh from the DB on every call rather than trusting the
// JWT (which only ever carries {sub, email}), so an admin role change takes
// effect immediately instead of waiting for the employee's session to expire.
export async function requireEmployeeWithRole(req: NextRequest, allowedRoles: EmployeeRoleId[]) {
  const session = await requireEmployeeSession(req);
  if (!session) {
    return { employee: null, status: 401 as const, error: 'Unauthorized' };
  }

  const employee = await prisma.employee.findUnique({ where: { id: session.sub } });
  // A terminated employee's existing session cookie stops working at once,
  // not when it expires.
  if (!employee || employee.status === 'TERMINATED') {
    return { employee: null, status: 401 as const, error: 'Unauthorized' };
  }

  if (!hasAnyRole(employee.roles, allowedRoles)) {
    return { employee: null, status: 403 as const, error: "You don't have access to this." };
  }

  return { employee, status: 200 as const, error: null };
}

// Lead access is per lead TYPE (marketing leads for Sales/Lead Generation,
// job applications for HR — see allowedLeadTypesForRoles). Re-read from the
// DB on every call, same as requireEmployeeWithRole.
export async function requireEmployeeLeadAccess(req: NextRequest) {
  const session = await requireEmployeeSession(req);
  if (!session) {
    return { employee: null, allowedTypes: [], status: 401 as const, error: 'Unauthorized' };
  }
  const employee = await prisma.employee.findUnique({ where: { id: session.sub }, select: { id: true, name: true, roles: true, status: true } });
  if (!employee || employee.status === 'TERMINATED') {
    return { employee: null, allowedTypes: [], status: 401 as const, error: 'Unauthorized' };
  }
  const allowedTypes = allowedLeadTypesForRoles(employee.roles);
  if (allowedTypes.length === 0) {
    return { employee: null, allowedTypes, status: 403 as const, error: "You don't have access to leads." };
  }
  return { employee, allowedTypes, status: 200 as const, error: null };
}

/**
 * The signed-in employee's session, or null when there is none — or when
 * the account has since been terminated or deleted. Every /api/portal route
 * uses this instead of the bare cookie check, so offboarding cuts access
 * immediately rather than when the 12h session expires.
 */
export async function requireActiveEmployeeSession(req: NextRequest) {
  const session = await requireEmployeeSession(req);
  if (!session) return null;
  const employee = await prisma.employee.findUnique({ where: { id: session.sub }, select: { status: true } });
  if (!employee || employee.status === 'TERMINATED') return null;
  return session;
}
