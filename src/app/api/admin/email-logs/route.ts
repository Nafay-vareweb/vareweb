import { NextRequest } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';

const querySchema = z.object({
  page: z.coerce.number().int().min(1).max(10_000).default(1),
  status: z.enum(['PENDING', 'SENDING', 'RETRY', 'ACCEPTED', 'FAILED', 'SKIPPED']).optional(),
  kind: z.enum(['AUTO_REPLY', 'INTERNAL', 'TEST']).optional(),
});

const PAGE_SIZE = 30;

// Delivery log for the admin email page. Message bodies are not returned in
// the list (they can hold personal data and are only needed on demand).
export const GET = withErrorHandling(async (req: NextRequest) => {
  const parsed = querySchema.safeParse(Object.fromEntries(req.nextUrl.searchParams));
  if (!parsed.success) return noStoreJson({ ok: false, error: 'Invalid filters.' }, { status: 400 });
  const { page, status, kind } = parsed.data;
  const where = { ...(status ? { status } : {}), ...(kind ? { kind } : {}) };

  const [rows, total, groups] = await Promise.all([
    prisma.emailLog.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      select: {
        id: true,
        kind: true,
        templateKey: true,
        leadId: true,
        toAddress: true,
        subject: true,
        status: true,
        attempts: true,
        maxAttempts: true,
        nextAttemptAt: true,
        lastError: true,
        providerResponse: true,
        acceptedAt: true,
        createdAt: true,
        updatedAt: true,
      },
    }),
    prisma.emailLog.count({ where }),
    prisma.emailLog.groupBy({ by: ['status'], where: kind ? { kind } : {}, _count: { _all: true } }),
  ]);

  return noStoreJson({
    ok: true,
    logs: rows,
    total,
    page,
    pageCount: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    statusCounts: Object.fromEntries(groups.map((g) => [g.status, g._count._all])),
  });
});
