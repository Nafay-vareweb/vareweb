import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { requireEmployeeWithRole } from '@/lib/server/employeeAccess';
import { BLOGS_ROLES } from '@/lib/roles';
import { getDistinctBlogCategories } from '@/lib/server/blogCategories';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const access = await requireEmployeeWithRole(req, BLOGS_ROLES);
  if (!access.employee) {
    return NextResponse.json({ ok: false, error: access.error }, { status: access.status });
  }
  const categories = await getDistinctBlogCategories();
  return NextResponse.json({ ok: true, categories });
});
