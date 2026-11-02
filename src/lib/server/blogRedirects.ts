import { revalidatePath } from 'next/cache';
import { PostStatus } from '@/generated/prisma/enums';
import { prisma } from '@/lib/prisma';

// Shared by the admin and portal redirect APIs, the blog post page (lookup)
// and the post-save routes (auto-redirect when a published slug is renamed).

export interface BlogRedirectRow {
  id: string;
  fromSlug: string;
  toUrl: string;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
  /** ok = working; shadowed = a published post owns the old URL so it never fires; broken = destination post doesn't exist. */
  health: 'ok' | 'shadowed' | 'broken';
  healthNote: string | null;
}

type Result<T> = { ok: true; data: T } | { ok: false; status: number; error: string };

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_URL_LENGTH = 2048;

type DbRow = { id: string; fromSlug: string; toUrl: string; createdBy: string | null; createdAt: Date; updatedAt: Date };

function toRow(r: DbRow, health: Pick<BlogRedirectRow, 'health' | 'healthNote'> = { health: 'ok', healthNote: null }): BlogRedirectRow {
  return { ...r, createdAt: r.createdAt.toISOString(), updatedAt: r.updatedAt.toISOString(), ...health };
}

/** Pulls a bare slug out of whatever the editor pasted: "slug", "/blogs/slug", or a full blog URL. */
export function parseOldSlug(input: string): string | null {
  let value = input.trim();
  if (!value) return null;
  value = value.replace(/^https?:\/\/[^/]+/i, '').split(/[?#]/)[0];
  value = value.replace(/^\/+/, '').replace(/\/+$/, '');
  value = value.replace(/^blogs?\//i, '').toLowerCase();
  return SLUG_RE.test(value) ? value : null;
}

/**
 * Accepts a site path ("/blogs/x", "/services"), an absolute http(s) URL, or a
 * bare post slug (expanded to "/blogs/<slug>"). Rejects anything else —
 * notably "//host" and "javascript:" style values.
 */
export function parseTargetUrl(input: string): string | null {
  const value = input.trim();
  if (!value || value.length > MAX_URL_LENGTH || /\s/.test(value)) return null;
  if (value.startsWith('//')) return null;
  if (value.startsWith('/')) return value;
  if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value);
      return url.hostname ? url.toString() : null;
    } catch {
      return null;
    }
  }
  return SLUG_RE.test(value.toLowerCase()) ? `/blogs/${value.toLowerCase()}` : null;
}

/** The blog slug a destination points at, when it points at one of our own posts. */
function targetPostSlug(toUrl: string): string | null {
  let path = toUrl;
  if (/^https?:\/\//i.test(toUrl)) {
    try {
      const url = new URL(toUrl);
      if (!/(^|\.)vareweb\.com$/i.test(url.hostname)) return null;
      path = url.pathname;
    } catch {
      return null;
    }
  }
  const match = path.split(/[?#]/)[0].replace(/\/+$/, '').match(/^\/blogs?\/([^/]+)$/i);
  return match ? match[1].toLowerCase() : null;
}

function revalidateSlug(slug: string) {
  revalidatePath(`/blogs/${slug}`);
  revalidatePath(`/blog/${slug}`);
}

/** Where /blogs/[slug] should forward to when no published post owns it. Never throws. */
export async function getBlogRedirectTarget(slug: string): Promise<string | null> {
  try {
    const found = await prisma.blogRedirect.findUnique({ where: { fromSlug: slug.toLowerCase() }, select: { toUrl: true } });
    return found?.toUrl ?? null;
  } catch (error) {
    console.error('Failed to look up blog redirect:', error);
    return null;
  }
}

/** Redirects plus a health check on each, so a backwards or dead redirect is visible instead of silently doing nothing. */
export async function listBlogRedirects(): Promise<BlogRedirectRow[]> {
  const rows = await prisma.blogRedirect.findMany({ orderBy: { updatedAt: 'desc' } });
  const targets = rows.map((r) => targetPostSlug(r.toUrl));
  const wanted = [...new Set([...rows.map((r) => r.fromSlug), ...targets.filter((t): t is string => Boolean(t))])];
  const published = new Set(
    (await prisma.blogPost.findMany({ where: { slug: { in: wanted }, status: PostStatus.PUBLISHED }, select: { slug: true } })).map((p) => p.slug)
  );
  const redirectSources = new Set(rows.map((r) => r.fromSlug));
  return rows.map((r, i) => {
    if (published.has(r.fromSlug)) {
      return toRow(r, { health: 'shadowed', healthNote: 'Not used: a published post already lives at this URL, so visitors see that post instead.' });
    }
    const target = targets[i];
    if (target && !published.has(target) && !redirectSources.has(target)) {
      return toRow(r, { health: 'broken', healthNote: `Destination not found: no published post at /blogs/${target}.` });
    }
    return toRow(r);
  });
}

async function validate(fromSlug: string, toUrl: string, ignoreId?: string): Promise<string | null> {
  const targetSlug = targetPostSlug(toUrl);
  if (targetSlug === fromSlug) return 'A URL cannot redirect to itself.';

  if (targetSlug) {
    const [post, hop] = await Promise.all([
      prisma.blogPost.findFirst({ where: { slug: targetSlug, status: PostStatus.PUBLISHED }, select: { id: true } }),
      prisma.blogRedirect.findUnique({ where: { fromSlug: targetSlug }, select: { id: true } }),
    ]);
    if (!post && !hop) {
      return `There is no published post at /blogs/${targetSlug}, so visitors would land on a "Not found" page. Check the destination, or publish that post first.`;
    }
  }

  const owner = await prisma.blogPost.findFirst({ where: { slug: fromSlug, status: PostStatus.PUBLISHED }, select: { title: true } });
  if (owner) {
    return `"${owner.title}" is still published at this URL, so a redirect here would never be used. Rename or unpublish that post first.`;
  }

  // Follow the destination through existing redirects to catch loops (A → B → A).
  const seen = new Set<string>([fromSlug]);
  let next = targetSlug;
  for (let hops = 0; next && hops < 10; hops++) {
    if (seen.has(next)) return 'That would create a redirect loop.';
    seen.add(next);
    const hop = await prisma.blogRedirect.findUnique({ where: { fromSlug: next }, select: { id: true, toUrl: true } });
    if (!hop || hop.id === ignoreId) break;
    next = targetPostSlug(hop.toUrl);
  }
  return null;
}

export async function saveBlogRedirect(input: { fromSlug: string; toUrl: string }, actorName: string): Promise<Result<BlogRedirectRow>> {
  const fromSlug = parseOldSlug(input.fromSlug ?? '');
  if (!fromSlug) return { ok: false, status: 400, error: 'Enter the old blog URL or slug, e.g. /blogs/my-old-post.' };
  const toUrl = parseTargetUrl(input.toUrl ?? '');
  if (!toUrl) return { ok: false, status: 400, error: 'Enter a destination: a path like /blogs/new-post, or a full https:// URL.' };

  const existing = await prisma.blogRedirect.findUnique({ where: { fromSlug }, select: { id: true } });
  const problem = await validate(fromSlug, toUrl, existing?.id);
  if (problem) return { ok: false, status: 400, error: problem };

  const row = await prisma.blogRedirect.upsert({
    where: { fromSlug },
    create: { fromSlug, toUrl, createdBy: actorName },
    update: { toUrl },
  });
  revalidateSlug(fromSlug);
  return { ok: true, data: toRow(row) };
}

export async function updateBlogRedirect(id: string, input: { toUrl: string }): Promise<Result<BlogRedirectRow>> {
  const existing = await prisma.blogRedirect.findUnique({ where: { id } });
  if (!existing) return { ok: false, status: 404, error: 'Redirect not found.' };
  const toUrl = parseTargetUrl(input.toUrl ?? '');
  if (!toUrl) return { ok: false, status: 400, error: 'Enter a destination: a path like /blogs/new-post, or a full https:// URL.' };

  const problem = await validate(existing.fromSlug, toUrl, id);
  if (problem) return { ok: false, status: 400, error: problem };

  const row = await prisma.blogRedirect.update({ where: { id }, data: { toUrl } });
  revalidateSlug(row.fromSlug);
  return { ok: true, data: toRow(row) };
}

export async function deleteBlogRedirect(id: string): Promise<Result<null>> {
  const existing = await prisma.blogRedirect.findUnique({ where: { id } });
  if (!existing) return { ok: false, status: 404, error: 'Redirect not found.' };
  await prisma.blogRedirect.delete({ where: { id } });
  revalidateSlug(existing.fromSlug);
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
    const toUrl = `/blogs/${newSlug}`;
    await prisma.blogRedirect.deleteMany({ where: { fromSlug: newSlug } });
    await prisma.blogRedirect.upsert({
      where: { fromSlug: oldSlug },
      create: { fromSlug: oldSlug, toUrl, createdBy: actorName },
      update: { toUrl },
    });
    const pointingAtOld = await prisma.blogRedirect.findMany({ where: { toUrl: `/blogs/${oldSlug}` }, select: { id: true, fromSlug: true } });
    for (const r of pointingAtOld) {
      await prisma.blogRedirect.update({ where: { id: r.id }, data: { toUrl } });
      revalidateSlug(r.fromSlug);
    }
    revalidateSlug(oldSlug);
  } catch (error) {
    console.error('Failed to record blog slug change redirect:', error);
  }
}
