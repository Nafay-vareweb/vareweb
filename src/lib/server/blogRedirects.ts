import { revalidatePath } from 'next/cache';
import { PostStatus } from '@/generated/prisma/enums';
import { prisma } from '@/lib/prisma';
import { blogPath, blogSlugOfPath, normalizePath, parseSourcePath, parseTargetUrl, targetPath } from '@/lib/redirectPaths';
import { invalidateRedirectCache } from '@/lib/server/redirectLookup';

// Redirects for ANY page on the site (a blog post, a service page, a removed
// page…), applied by src/proxy.ts. Shared by the admin and portal redirect
// APIs, the blog post page (fallback lookup) and the post-save routes
// (auto-redirect when a published slug is renamed).

export interface BlogRedirectRow {
  id: string;
  fromPath: string;
  toUrl: string;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
  /** ok = working; overrides = a published blog post lives at the old URL and this redirect hides it; broken = the destination blog post doesn't exist. */
  health: 'ok' | 'overrides' | 'broken';
  healthNote: string | null;
}

type Result<T> = { ok: true; data: T } | { ok: false; status: number; error: string };

type DbRow = { id: string; fromPath: string; toUrl: string; createdBy: string | null; createdAt: Date; updatedAt: Date };

function toRow(r: DbRow, health: Pick<BlogRedirectRow, 'health' | 'healthNote'> = { health: 'ok', healthNote: null }): BlogRedirectRow {
  return { ...r, createdAt: r.createdAt.toISOString(), updatedAt: r.updatedAt.toISOString(), ...health };
}

const SOURCE_HELP = 'Enter the old page URL, e.g. /services/old-page or /blogs/my-old-post. Admin, portal and API URLs cannot be redirected.';
const TARGET_HELP = 'Enter a destination: a path like /services/new-page, or a full https:// URL.';

function revalidateSource(fromPath: string) {
  revalidatePath(fromPath);
  const slug = blogSlugOfPath(fromPath);
  if (slug) revalidatePath(`/blog/${slug}`);
}

/** Fallback for /blogs/[slug]: the proxy normally forwards first, this covers a stale in-memory copy. Never throws. */
export async function getBlogRedirectTarget(slug: string): Promise<string | null> {
  try {
    const found = await prisma.blogRedirect.findUnique({ where: { fromPath: blogPath(slug.toLowerCase()) }, select: { toUrl: true } });
    return found?.toUrl ?? null;
  } catch (error) {
    console.error('Failed to look up blog redirect:', error);
    return null;
  }
}

/** Redirects plus a health check on each, so a backwards or dead redirect is visible instead of silently doing nothing. */
export async function listBlogRedirects(): Promise<BlogRedirectRow[]> {
  const rows = await prisma.blogRedirect.findMany({ orderBy: { updatedAt: 'desc' } });
  const sources = rows.map((r) => blogSlugOfPath(r.fromPath));
  const targets = rows.map((r) => {
    const path = targetPath(r.toUrl);
    return path ? blogSlugOfPath(path) : null;
  });
  const wanted = [...new Set([...sources, ...targets].filter((s): s is string => Boolean(s)))];
  const published = new Set(
    wanted.length
      ? (await prisma.blogPost.findMany({ where: { slug: { in: wanted }, status: PostStatus.PUBLISHED }, select: { slug: true } })).map((p) => p.slug)
      : []
  );
  const redirectSources = new Set(rows.map((r) => r.fromPath));
  return rows.map((r, i) => {
    const source = sources[i];
    if (source && published.has(source)) {
      return toRow(r, { health: 'overrides', healthNote: 'A published post lives at this URL, but this redirect sends visitors away from it. Remove the redirect to show the post again.' });
    }
    const target = targets[i];
    if (target && !published.has(target) && !redirectSources.has(blogPath(target))) {
      return toRow(r, { health: 'broken', healthNote: `Destination not found: no published post at /blogs/${target}.` });
    }
    return toRow(r);
  });
}

async function validate(fromPath: string, toUrl: string, ignoreId?: string): Promise<string | null> {
  const destination = targetPath(toUrl);
  if (destination === fromPath) return 'A URL cannot redirect to itself.';

  const destinationSlug = destination ? blogSlugOfPath(destination) : null;
  if (destinationSlug) {
    const [post, hop] = await Promise.all([
      prisma.blogPost.findFirst({ where: { slug: destinationSlug, status: PostStatus.PUBLISHED }, select: { id: true } }),
      prisma.blogRedirect.findUnique({ where: { fromPath: blogPath(destinationSlug) }, select: { id: true } }),
    ]);
    if (!post && !hop) {
      return `There is no published post at /blogs/${destinationSlug}, so visitors would land on a "Not found" page. Check the destination, or publish that post first.`;
    }
  }

  // A redirect fires before the page does, so one parked on a live post's URL would hide that post.
  const sourceSlug = blogSlugOfPath(fromPath);
  if (sourceSlug) {
    const owner = await prisma.blogPost.findFirst({ where: { slug: sourceSlug, status: PostStatus.PUBLISHED }, select: { title: true } });
    if (owner) {
      return `"${owner.title}" is still published at this URL, so a redirect here would hide it. Rename or unpublish that post first.`;
    }
  }

  // Follow the destination through existing redirects to catch loops (A → B → A).
  const seen = new Set<string>([fromPath]);
  let next = destination;
  for (let hops = 0; next && hops < 10; hops++) {
    if (seen.has(next)) return 'That would create a redirect loop.';
    seen.add(next);
    const hop = await prisma.blogRedirect.findUnique({ where: { fromPath: next }, select: { id: true, toUrl: true } });
    if (!hop || hop.id === ignoreId) break;
    next = targetPath(hop.toUrl);
  }
  return null;
}

export async function saveBlogRedirect(input: { fromPath: string; toUrl: string }, actorName: string): Promise<Result<BlogRedirectRow>> {
  const fromPath = parseSourcePath(input.fromPath ?? '');
  if (!fromPath) return { ok: false, status: 400, error: SOURCE_HELP };
  const toUrl = parseTargetUrl(input.toUrl ?? '');
  if (!toUrl) return { ok: false, status: 400, error: TARGET_HELP };

  const existing = await prisma.blogRedirect.findUnique({ where: { fromPath }, select: { id: true } });
  const problem = await validate(fromPath, toUrl, existing?.id);
  if (problem) return { ok: false, status: 400, error: problem };

  const row = await prisma.blogRedirect.upsert({
    where: { fromPath },
    create: { fromPath, toUrl, createdBy: actorName },
    update: { toUrl },
  });
  invalidateRedirectCache();
  revalidateSource(fromPath);
  return { ok: true, data: toRow(row) };
}

export async function updateBlogRedirect(id: string, input: { toUrl: string }): Promise<Result<BlogRedirectRow>> {
  const existing = await prisma.blogRedirect.findUnique({ where: { id } });
  if (!existing) return { ok: false, status: 404, error: 'Redirect not found.' };
  const toUrl = parseTargetUrl(input.toUrl ?? '');
  if (!toUrl) return { ok: false, status: 400, error: TARGET_HELP };

  const problem = await validate(existing.fromPath, toUrl, id);
  if (problem) return { ok: false, status: 400, error: problem };

  const row = await prisma.blogRedirect.update({ where: { id }, data: { toUrl } });
  invalidateRedirectCache();
  revalidateSource(row.fromPath);
  return { ok: true, data: toRow(row) };
}

export async function deleteBlogRedirect(id: string): Promise<Result<null>> {
  const existing = await prisma.blogRedirect.findUnique({ where: { id } });
  if (!existing) return { ok: false, status: 404, error: 'Redirect not found.' };
  await prisma.blogRedirect.delete({ where: { id } });
  invalidateRedirectCache();
  revalidateSource(existing.fromPath);
  return { ok: true, data: null };
}

/**
 * Called after a published post's slug is renamed: the old URL forwards to the
 * new one, redirects that pointed at the old URL follow along (no chains), and
 * a redirect sitting on the new slug is dropped (the post now owns it). Never
 * throws — a missing table must not make saving a post fail.
 */
export async function recordSlugChange(oldSlug: string, newSlug: string, actorName: string): Promise<void> {
  if (oldSlug === newSlug) return;
  try {
    const fromPath = blogPath(oldSlug);
    const toUrl = blogPath(newSlug);
    await prisma.blogRedirect.deleteMany({ where: { fromPath: toUrl } });
    await prisma.blogRedirect.upsert({
      where: { fromPath },
      create: { fromPath, toUrl, createdBy: actorName },
      update: { toUrl },
    });
    const pointingAtOld = await prisma.blogRedirect.findMany({ where: { toUrl: fromPath }, select: { id: true, fromPath: true } });
    for (const r of pointingAtOld) {
      await prisma.blogRedirect.update({ where: { id: r.id }, data: { toUrl } });
      revalidateSource(r.fromPath);
    }
    invalidateRedirectCache();
    revalidateSource(fromPath);
  } catch (error) {
    console.error('Failed to record blog slug change redirect:', error);
  }
}

/**
 * A post that goes live at a URL takes over any redirect parked there —
 * redirects fire before the page does, so leaving it would hide the new post.
 * Never throws.
 */
export async function releaseBlogSlug(slug: string): Promise<void> {
  try {
    const { count } = await prisma.blogRedirect.deleteMany({ where: { fromPath: normalizePath(blogPath(slug)) } });
    if (count > 0) invalidateRedirectCache();
  } catch (error) {
    console.error('Failed to release blog redirect for a published post:', error);
  }
}
