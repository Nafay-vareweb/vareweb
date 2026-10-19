import type { NextRequest } from 'next/server';
import { headers } from 'next/headers';
import { prisma } from '@/lib/prisma';
import type { Prisma } from '@/generated/prisma/client';
import { verifyAdminSession, ADMIN_SESSION_COOKIE } from '@/lib/auth/session';
import { verifyEmployeeSession, EMPLOYEE_SESSION_COOKIE } from '@/lib/auth/employee-session';
import { getClientIp } from '@/lib/server/http';

interface LogActivityInput {
  actorType: 'ADMIN' | 'EMPLOYEE';
  actorId: string;
  actorName: string;
  action: string;
  targetType?: string;
  targetId?: string;
  detail?: Prisma.InputJsonValue;
}

// Read from the request being handled, so the many routes that log don't
// each have to pass the address along. Null outside a request (scheduled
// jobs) or when no proxy header is present.
async function requestIp(): Promise<string | null> {
  try {
    return getClientIp({ headers: await headers() })?.slice(0, 64) || null;
  } catch {
    return null;
  }
}

// Scoped to accountability actions (admin decisions, cross-employee
// changes) and admin/employee sign-ins — not a generic system log. See
// prisma/schema.prisma's AuditLog model comment for the exact scope reasoning.
export async function logActivity(input: LogActivityInput) {
  await prisma.auditLog.create({
    data: {
      actorType: input.actorType,
      actorId: input.actorId,
      actorName: input.actorName,
      action: input.action,
      targetType: input.targetType,
      targetId: input.targetId,
      detail: input.detail,
      ip: await requestIp(),
    },
  });
}

export type AuthAuditAction = 'auth.signed_in' | 'auth.sign_in_failed' | 'auth.signed_out' | 'auth.password_changed';

/**
 * Sign-in trail for the admin console and employee portal. Never throws:
 * a logging hiccup must not stop anyone signing in or out.
 */
export async function logAuthEvent(input: {
  area: 'admin' | 'portal';
  actorId: string;
  actorName: string;
  action: AuthAuditAction;
  reason?: string;
}) {
  await logActivity({
    actorType: input.area === 'admin' ? 'ADMIN' : 'EMPLOYEE',
    actorId: input.actorId,
    actorName: input.actorName,
    action: input.action,
    targetType: 'Auth',
    detail: input.reason ? { reason: input.reason } : undefined,
  }).catch((err) => console.error('[audit] auth event not recorded', err));
}

// The admin mutation routes only rely on src/proxy.ts for gating and never
// read the session themselves — this is the one place that needs to know
// WHICH admin acted, purely for the audit trail's actorId/actorName.
export async function getAdminActor(req: NextRequest): Promise<{ actorId: string; actorName: string } | null> {
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = token ? await verifyAdminSession(token) : null;
  if (!session) return null;
  const admin = await prisma.adminUser.findUnique({ where: { id: session.sub }, select: { name: true } });
  return { actorId: session.sub, actorName: admin?.name ?? session.email };
}

// Portal counterpart of getAdminActor, for the sign-out trail.
export async function getEmployeeActor(req: NextRequest): Promise<{ actorId: string; actorName: string } | null> {
  const token = req.cookies.get(EMPLOYEE_SESSION_COOKIE)?.value;
  const session = token ? await verifyEmployeeSession(token) : null;
  if (!session) return null;
  const employee = await prisma.employee.findUnique({ where: { id: session.sub }, select: { name: true } });
  return { actorId: session.sub, actorName: employee?.name ?? session.email };
}
