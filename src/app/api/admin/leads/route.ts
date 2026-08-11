import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { LeadType } from '@/generated/prisma/enums';
import { withErrorHandling } from '@/lib/server/apiHandler';

function isLeadType(value: string | null): value is LeadType {
  return Boolean(value) && Object.values(LeadType).includes(value as LeadType);
}

export const GET = withErrorHandling(async (req: NextRequest) => {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  const status = searchParams.get('status');

  const leads = await prisma.lead.findMany({
    where: {
      ...(isLeadType(type) ? { type } : {}),
      ...(status ? { status } : {}),
    },
    orderBy: { createdAt: 'desc' },
    take: 200,
  });
  return NextResponse.json({ ok: true, leads });
});
