import { NextResponse } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { getDistinctBlogCategories } from '@/lib/server/blogCategories';

export const GET = withErrorHandling(async () => {
  const categories = await getDistinctBlogCategories();
  return NextResponse.json({ ok: true, categories });
});
