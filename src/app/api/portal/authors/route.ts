import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { BLOGS_ROLES } from '@/lib/roles';

// GET only — the byline picker for the portal blog editor needs this;
// Author (name/bio/socials for public display) isn't sensitive data, but
// creating/editing authors themselves stays admin-only.
export const GET = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, BLOGS_ROLES);
  if (!access.employee) {
    return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
  }

  const authors = await prisma.author.findMany({
    orderBy: { name: 'asc' },
    select: { id: true, name: true, avatarUrl: true, email: true },
  });
  return NextResponse.json({ ok: true, authors });
});
