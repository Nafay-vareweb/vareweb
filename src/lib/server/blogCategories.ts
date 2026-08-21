import { prisma } from '@/lib/prisma';

// BlogPost.category is a single comma-joined string (e.g. "Designing, Web
// Design") rather than a structured array — that's how it's always been
// stored, and every public-facing consumer (blog listing/detail pages)
// already parses it this way via `.split(',')`. Rather than migrate the
// column and every reader of it, the multi-select editor UI just writes
// back a comma-joined string in the same format; this is the one place that
// reconstructs the distinct tag list those checkboxes are built from.
export async function getDistinctBlogCategories(): Promise<string[]> {
  const posts = await prisma.blogPost.findMany({ select: { category: true } });
  const set = new Set<string>();
  for (const post of posts) {
    if (!post.category) continue;
    for (const tag of post.category.split(',')) {
      const trimmed = tag.trim();
      if (trimmed) set.add(trimmed);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}
