// One-time follow-up to scripts/migrate-wordpress.ts: that script stored
// featured images as the OLD WordPress site's raw media URL, and inline
// <img> tags inside migrated post content were carried over untouched — so
// every migrated post is currently hotlinking images from the old
// WordPress site rather than this app actually hosting them. If that old
// site/hosting ever goes away, every migrated post loses its images at
// once.
//
// This script finds every non-local image reference (featuredImage, inline
// <img src> in html blocks, and image-block src) on every BlogPost,
// downloads it, runs it through the exact same processing the live upload
// endpoint uses (src/app/api/admin/upload/route.ts — resize, strip EXIF,
// convert to webp), saves it into this app's own upload storage, and
// rewrites the post to point at the new local copy instead.
//
// Safe to re-run: anything already under /uploads/ is left alone, and a
// failed download just leaves that one image pointing at the old URL
// (logged, not fatal) rather than corrupting the post.
//
// Run with: npx tsx scripts/migrate-wordpress-images.ts
//           npx tsx scripts/migrate-wordpress-images.ts --apply
import 'dotenv/config';
import path from 'path';
import { mkdir, writeFile } from 'fs/promises';
import { randomUUID } from 'crypto';
import sharp from 'sharp';
import { PrismaClient, type Prisma } from '../src/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import type { Block } from '../src/lib/blocks/types';
import { getUploadsDir } from '../src/lib/server/uploadsDir';

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error('DATABASE_URL is not set.');
  process.exit(1);
}

function parseDatabaseUrl(databaseUrl: string) {
  const url = new URL(databaseUrl);
  return {
    host: url.hostname,
    port: url.port ? Number(url.port) : 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, ''),
    connectionLimit: 5,
  };
}

const prisma = new PrismaClient({ adapter: new PrismaMariaDb(parseDatabaseUrl(DATABASE_URL)) });

const APPLY = process.argv.includes('--apply');

const MAX_WIDTH: Record<'featured' | 'content', number> = { featured: 1920, content: 1920 };

function isLocalUrl(url: string): boolean {
  return url.startsWith('/uploads/');
}

const IMG_SRC_RE = /<img\b[^>]*\bsrc="([^"]+)"[^>]*>/g;

function findContentImageUrls(blocks: Block[]): Set<string> {
  const urls = new Set<string>();
  for (const block of blocks) {
    if (block.type === 'html') {
      const re = new RegExp(IMG_SRC_RE);
      let m: RegExpExecArray | null;
      while ((m = re.exec(block.html))) {
        if (!isLocalUrl(m[1])) urls.add(m[1]);
      }
    } else if (block.type === 'image' && block.src && !isLocalUrl(block.src)) {
      urls.add(block.src);
    }
  }
  return urls;
}

// Cache so a URL referenced by multiple posts (e.g. a reused placeholder)
// is only downloaded once per run.
const urlCache = new Map<string, string | null>();

async function downloadAndStore(sourceUrl: string, kind: 'featured' | 'content'): Promise<string | null> {
  if (urlCache.has(sourceUrl)) return urlCache.get(sourceUrl)!;

  try {
    const res = await fetch(sourceUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; VarewebImageMigration/1.0)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.startsWith('image/')) throw new Error(`response was not an image (${contentType || 'no content-type'})`);

    const inputBuffer = Buffer.from(await res.arrayBuffer());
    const output = await sharp(inputBuffer)
      .rotate()
      .resize({ width: MAX_WIDTH[kind], withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();

    const now = new Date();
    const year = String(now.getFullYear());
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const dir = path.join(getUploadsDir(), year, month);
    await mkdir(dir, { recursive: true });
    const filename = `${randomUUID()}.webp`;
    await writeFile(path.join(dir, filename), output);

    const newUrl = `/uploads/${year}/${month}/${filename}`;
    urlCache.set(sourceUrl, newUrl);
    return newUrl;
  } catch (err) {
    console.error(`    FAILED: ${sourceUrl} — ${err instanceof Error ? err.message : err}`);
    urlCache.set(sourceUrl, null);
    return null;
  }
}

interface PostRow {
  id: string;
  slug: string;
  featuredImage: string | null;
  content: unknown;
}

async function migratePost(post: PostRow): Promise<{ changed: boolean; count: number }> {
  const blocks = (Array.isArray(post.content) ? post.content : []) as Block[];
  const contentUrls = findContentImageUrls(blocks);
  const featuredNeedsMigration = !!post.featuredImage && !isLocalUrl(post.featuredImage);
  const total = contentUrls.size + (featuredNeedsMigration ? 1 : 0);

  if (total === 0) return { changed: false, count: 0 };

  console.log(`${APPLY ? 'Migrating' : 'Would migrate'} ${total} image(s) for "${post.slug}"`);
  if (!APPLY) return { changed: true, count: total };

  let newFeatured = post.featuredImage;
  let featuredChanged = false;
  if (featuredNeedsMigration) {
    const newUrl = await downloadAndStore(post.featuredImage!, 'featured');
    if (newUrl) {
      newFeatured = newUrl;
      featuredChanged = true;
    }
  }

  const urlMap = new Map<string, string>();
  for (const url of contentUrls) {
    const newUrl = await downloadAndStore(url, 'content');
    if (newUrl) urlMap.set(url, newUrl);
  }

  let contentChanged = false;
  const newBlocks = blocks.map((block) => {
    if (block.type === 'html' && urlMap.size) {
      let html = block.html;
      let touched = false;
      for (const [oldUrl, newUrl] of urlMap) {
        if (html.includes(oldUrl)) {
          html = html.split(oldUrl).join(newUrl);
          touched = true;
        }
      }
      if (touched) {
        contentChanged = true;
        return { ...block, html };
      }
    } else if (block.type === 'image' && block.src && urlMap.has(block.src)) {
      contentChanged = true;
      return { ...block, src: urlMap.get(block.src)! };
    }
    return block;
  });

  if (featuredChanged || contentChanged) {
    await prisma.blogPost.update({
      where: { id: post.id },
      data: {
        ...(featuredChanged ? { featuredImage: newFeatured } : {}),
        ...(contentChanged ? { content: newBlocks as unknown as Prisma.InputJsonValue } : {}),
      },
    });
  }

  return { changed: featuredChanged || contentChanged, count: total };
}

async function main() {
  console.log(APPLY ? '--- Applying image migration ---' : '--- Dry run (pass --apply to download and re-host) ---');

  const posts = await prisma.blogPost.findMany({
    select: { id: true, slug: true, featuredImage: true, content: true },
  });
  console.log(`Checking ${posts.length} posts.\n`);

  let postsWithExternalImages = 0;
  let totalImages = 0;
  let failed = 0;

  for (const post of posts) {
    try {
      const result = await migratePost(post);
      if (result.changed) {
        postsWithExternalImages++;
        totalImages += result.count;
      }
    } catch (err) {
      console.error(`FAILED on "${post.slug}":`, err instanceof Error ? err.message : err);
      failed++;
    }
  }

  console.log('\n--- Summary ---');
  console.log(`Posts with external images: ${postsWithExternalImages}`);
  console.log(`Total external images ${APPLY ? 'migrated' : 'found'}: ${totalImages}`);
  if (failed) console.log(`Posts with errors: ${failed}`);
  if (!APPLY) console.log('\nRe-run with --apply to actually download and re-host these.');
}

main()
  .catch((err) => {
    console.error('Image migration aborted:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
