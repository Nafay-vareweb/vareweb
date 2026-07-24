// One-time fix for the first batch of scripts/migrate-wordpress.ts imports:
// 113 posts ended up with publishedAt stamped to the moment that migration
// run happened (all clustered within ~2.5 minutes of each other) instead of
// their real original WordPress publish date. createdAt on those same rows
// is correct (verified directly against the WordPress source DB) — the
// current version of migrate-wordpress.ts sets both fields from the same
// resolved date, so createdAt is a reliable stand-in for what publishedAt
// should have been.
//
// Fix: wherever publishedAt and createdAt differ by more than a second,
// set publishedAt = createdAt. No WordPress DB access needed.
//
// Run with: npx tsx scripts/fix-migrated-publish-dates.ts
//           npx tsx scripts/fix-migrated-publish-dates.ts --apply
import 'dotenv/config';
import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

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

async function main() {
  console.log(APPLY ? '--- Applying publishedAt fix ---' : '--- Dry run (pass --apply to write changes) ---');

  const posts = await prisma.blogPost.findMany({ select: { id: true, slug: true, publishedAt: true, createdAt: true } });
  console.log(`Checking ${posts.length} posts.\n`);

  const mismatched = posts.filter(
    (p) => !p.publishedAt || Math.abs(p.publishedAt.getTime() - p.createdAt.getTime()) > 1000
  );

  for (const p of mismatched) {
    console.log(
      `${APPLY ? 'Fixed' : 'Would fix'}: ${p.slug} — publishedAt ${p.publishedAt?.toISOString() ?? 'null'} -> ${p.createdAt.toISOString()}`
    );
    if (APPLY) {
      await prisma.blogPost.update({ where: { id: p.id }, data: { publishedAt: p.createdAt } });
    }
  }

  console.log('\n--- Summary ---');
  console.log(`${APPLY ? 'Fixed' : 'Would fix'}: ${mismatched.length}`);
  console.log(`Already correct: ${posts.length - mismatched.length}`);
  if (!APPLY) console.log('\nRe-run with --apply to actually write these changes.');
}

main()
  .catch((err) => {
    console.error('Fix aborted:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
