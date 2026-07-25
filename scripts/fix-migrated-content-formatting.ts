// One-time cleanup for posts imported by scripts/migrate-wordpress.ts before
// its cleanWpHtml() learned to strip the source WordPress DB's page-chrome
// (date/share-buttons/author-label header + site-footer contact form) that
// was baked directly into every post_content row. Re-applies the same
// <!-- wp: ... --> boundary extraction to the html already stored in
// BlogPost.content and updates rows in place. Idempotent: running it again
// on already-clean content is a no-op, since the first/last block-comment
// markers are unchanged by a prior run.
//
// Run with: npx tsx scripts/fix-migrated-content-formatting.ts
//           npx tsx scripts/fix-migrated-content-formatting.ts --apply
import 'dotenv/config';
import { PrismaClient, type Prisma } from '../src/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import type { HtmlBlock } from '../src/lib/blocks/types';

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

function extractGutenbergContent(html: string): string {
  const start = html.indexOf('<!-- wp:');
  if (start === -1) return html;
  const lastCloseStart = html.lastIndexOf('<!-- /wp:');
  if (lastCloseStart === -1 || lastCloseStart < start) return html.slice(start);
  const closeTagEnd = html.indexOf('-->', lastCloseStart);
  const end = closeTagEnd === -1 ? html.length : closeTagEnd + 3;
  return html.slice(start, end);
}

const APPLY = process.argv.includes('--apply');

async function main() {
  console.log(APPLY ? '--- Applying content cleanup ---' : '--- Dry run (pass --apply to write changes) ---');

  const posts = await prisma.blogPost.findMany({ select: { id: true, slug: true, content: true } });
  console.log(`Checking ${posts.length} posts.\n`);

  let changed = 0;
  let unchanged = 0;
  let noMarkers = 0;

  for (const post of posts) {
    const blocks = (Array.isArray(post.content) ? post.content : []) as unknown as HtmlBlock[];
    const htmlBlock = blocks.find((b) => b.type === 'html');
    if (!htmlBlock) {
      unchanged++;
      continue;
    }

    const before = htmlBlock.html;
    const after = extractGutenbergContent(before);

    if (before.indexOf('<!-- wp:') === -1) {
      noMarkers++;
      console.log(`[no markers] ${post.slug} — left untouched`);
      continue;
    }

    if (after === before) {
      unchanged++;
      continue;
    }

    const trimmedChars = before.length - after.length;
    console.log(
      `[${APPLY ? 'fixed' : 'would fix'}] ${post.slug} — trimmed ${trimmedChars} chars (${before.length} -> ${after.length})`
    );
    changed++;

    if (APPLY) {
      const newBlocks = blocks.map((b) => (b === htmlBlock ? { ...b, html: after } : b));
      await prisma.blogPost.update({
        where: { id: post.id },
        data: { content: newBlocks as unknown as Prisma.InputJsonValue },
      });
    }
  }

  console.log('\n--- Summary ---');
  console.log(`${APPLY ? 'Fixed' : 'Would fix'}: ${changed}`);
  console.log(`Already clean / no html block: ${unchanged}`);
  console.log(`No <!-- wp: --> markers found (left untouched): ${noMarkers}`);
}

main()
  .catch((err) => {
    console.error('Cleanup aborted:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
