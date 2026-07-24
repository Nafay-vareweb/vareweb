// Final step of the legacy-image recovery: the actual WordPress upload
// files have already been copied server-side (via SSH) from
// vareweb.com's old wp-content/uploads into varewebtest.bulk2cart.com's
// own storage under /uploads/legacy/<year>/<month>/<filename> — see
// scripts/list-legacy-image-urls.ts and the accompanying copy step. This
// script only rewrites BlogPost.featuredImage / inline <img src> / image
// block src from the old dead URL to the new local /uploads/legacy/...
// URL, for every file that's confirmed to now exist locally.
//
// Run with: npx tsx scripts/apply-legacy-image-urls.ts
//           npx tsx scripts/apply-legacy-image-urls.ts --apply
import 'dotenv/config';
import { readFileSync } from 'fs';
import { PrismaClient, type Prisma } from '../src/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import type { Block } from '../src/lib/blocks/types';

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

const prisma = new PrismaClient({ adapter: new PrismaMariaDb(parseDatabaseUrl(process.env.DATABASE_URL!)) });

const APPLY = process.argv.includes('--apply');

// /tmp/copy-results.log lines look like "FOUND 2026/06/some-file.webp" or
// "MISSING 2026/06/other-file.webp" — only FOUND entries have a real local
// file to point at.
const recoveredSuffixes = new Set(
  readFileSync('/tmp/copy-results.log', 'utf8')
    .split('\n')
    .filter((l) => l.startsWith('FOUND '))
    .map((l) => l.slice('FOUND '.length).trim())
);

function isLocalUrl(url: string): boolean {
  return url.startsWith('/uploads/');
}

function toLegacyUrl(oldUrl: string): string | null {
  const idx = oldUrl.indexOf('/uploads/');
  if (idx === -1) return null;
  const suffix = oldUrl.slice(idx + '/uploads/'.length);
  if (!recoveredSuffixes.has(suffix)) return null;
  return `/uploads/legacy/${suffix}`;
}

const IMG_SRC_RE = /<img\b[^>]*\bsrc="([^"]+)"[^>]*>/g;

interface PostRow {
  id: string;
  slug: string;
  featuredImage: string | null;
  content: unknown;
}

async function main() {
  console.log(APPLY ? '--- Applying legacy image URL rewrite ---' : '--- Dry run (pass --apply to write changes) ---');
  console.log(`Recovered files available: ${recoveredSuffixes.size}\n`);

  const posts = await prisma.blogPost.findMany({
    select: { id: true, slug: true, featuredImage: true, content: true },
  });

  let postsChanged = 0;
  let imagesRewritten = 0;
  let stillMissing = 0;

  for (const post of posts as PostRow[]) {
    let newFeatured = post.featuredImage;
    let featuredChanged = false;

    if (post.featuredImage && !isLocalUrl(post.featuredImage)) {
      const legacyUrl = toLegacyUrl(post.featuredImage);
      if (legacyUrl) {
        newFeatured = legacyUrl;
        featuredChanged = true;
      } else {
        stillMissing++;
      }
    }

    const blocks = (Array.isArray(post.content) ? post.content : []) as Block[];
    let contentChanged = false;
    const newBlocks = blocks.map((block) => {
      if (block.type === 'html') {
        let html = block.html;
        let touched = false;
        const re = new RegExp(IMG_SRC_RE);
        let m: RegExpExecArray | null;
        const seen = new Set<string>();
        while ((m = re.exec(block.html))) {
          const oldUrl = m[1];
          if (isLocalUrl(oldUrl) || seen.has(oldUrl)) continue;
          seen.add(oldUrl);
          const legacyUrl = toLegacyUrl(oldUrl);
          if (legacyUrl) {
            html = html.split(oldUrl).join(legacyUrl);
            touched = true;
          } else {
            stillMissing++;
          }
        }
        if (touched) {
          contentChanged = true;
          return { ...block, html };
        }
        return block;
      }
      if (block.type === 'image' && block.src && !isLocalUrl(block.src)) {
        const legacyUrl = toLegacyUrl(block.src);
        if (legacyUrl) {
          contentChanged = true;
          return { ...block, src: legacyUrl };
        }
        stillMissing++;
      }
      return block;
    });

    if (featuredChanged || contentChanged) {
      const count = (featuredChanged ? 1 : 0) + newBlocks.filter((b, i) => b !== blocks[i]).length;
      console.log(`${APPLY ? 'Fixed' : 'Would fix'}: ${post.slug} (${count} image ref${count === 1 ? '' : 's'})`);
      postsChanged++;
      imagesRewritten += count;

      if (APPLY) {
        await prisma.blogPost.update({
          where: { id: post.id },
          data: {
            ...(featuredChanged ? { featuredImage: newFeatured } : {}),
            ...(contentChanged ? { content: newBlocks as unknown as Prisma.InputJsonValue } : {}),
          },
        });
      }
    }
  }

  console.log('\n--- Summary ---');
  console.log(`Posts ${APPLY ? 'fixed' : 'would fix'}: ${postsChanged}`);
  console.log(`Image references ${APPLY ? 'rewritten' : 'would rewrite'}: ${imagesRewritten}`);
  if (stillMissing) console.log(`References with no recovered file (left untouched): ${stillMissing}`);
  if (!APPLY) console.log('\nRe-run with --apply to actually write these changes.');
}

main()
  .catch((err) => {
    console.error('Rewrite aborted:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
