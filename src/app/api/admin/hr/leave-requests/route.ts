import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const params = req.nextUrl.searchParams;
  const status = params.get('status');
  const employeeId = params.get('employeeId');

  const requests = await prisma.leaveRequest.findMany({
    where: {
      ...(status ? { status: status as 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED' } : {}),
      ...(employeeId ? { employeeId } : {}),
    },
    include: { employee: { select: { id: true, employeeCode: true, name: true } } },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({ ok: true, requests });
});
