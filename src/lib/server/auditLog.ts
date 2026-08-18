import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import type { Prisma } from '@/generated/prisma/client';
import { verifyAdminSession, ADMIN_SESSION_COOKIE } from '@/lib/auth/session';

interface LogActivityInput {
  actorType: 'ADMIN' | 'EMPLOYEE';
  actorId: string;
  actorName: string;
  action: string;
  targetType?: string;
  targetId?: string;
  detail?: Prisma.InputJsonValue;
}

// Scoped to HR-accountability actions (admin decisions, cross-employee
// changes) — not a generic system log. See prisma/schema.prisma's AuditLog
// model comment for the exact scope reasoning.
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
    },
  });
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
