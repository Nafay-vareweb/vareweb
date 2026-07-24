// One-time WordPress -> vareweb CMS content migration.
//
// Reads published posts (+ authors, categories/tags, Yoast SEO meta,
// featured images) directly from the OLD WordPress MySQL database and
// writes them into the NEW BlogPost/Author tables via the existing Prisma
// client. Does not touch the application, the Prisma schema, or the
// frontend — this is a standalone data migration only.
//
// Run with: npx tsx scripts/migrate-wordpress.ts
// (see the usage notes at the bottom of this file for required env vars)
//
// Self-contained on purpose, like scripts/seed-admin.ts: relative imports
// only, so it doesn't depend on the `@/*` path alias being resolved outside
// of Next.js's own bundler.
import 'dotenv/config';
import mariadb from 'mariadb';
import { PrismaClient, type Prisma } from '../src/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PostStatus } from '../src/generated/prisma/enums';
import { slugify, uniqueSlug } from '../src/lib/server/slug';
import { newBlockId, type HtmlBlock } from '../src/lib/blocks/types';

// ─── Config ─────────────────────────────────────────────────────────────────

const DATABASE_URL = process.env.DATABASE_URL;
const WORDPRESS_DATABASE_URL = process.env.WORDPRESS_DATABASE_URL;
const WP_PREFIX = process.env.WORDPRESS_TABLE_PREFIX || 'wp_';

if (!DATABASE_URL) {
  console.error('DATABASE_URL is not set (this is the vareweb CMS database — see .env).');
  process.exit(1);
}
if (!WORDPRESS_DATABASE_URL) {
  console.error(
    'WORDPRESS_DATABASE_URL is not set. Add it to .env, e.g.\n' +
      '  WORDPRESS_DATABASE_URL="mysql://user:pass@host:3306/wordpress_db_name"\n' +
      'This must point at the OLD WordPress database (its wp_posts table still ' +
      'having your content is what this script depends on) — it is a separate ' +
      'database from the one the app itself uses.'
  );
  process.exit(1);
}

// Same parsing approach as src/lib/prisma.ts: the mariadb driver's own
// connection-string parser only accepts a "mariadb://" scheme, so both
// database URLs are parsed into explicit option objects instead.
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

const wpConnectionConfig = parseDatabaseUrl(WORDPRESS_DATABASE_URL);

// The WordPress DB is reached over the open internet (Hostinger Remote
// MySQL), not localhost/LAN like the app's own DB usually is. mariadb's
// defaults — 1000ms connectTimeout, 10000ms acquireTimeout — are tuned for
// a same-host connection and are too tight for that extra network hop; a
// single slow TLS/TCP handshake surfaces as ER_CONNECTION_TIMEOUT before
// any SQL ever runs. Widened here, only for this pool.
const wpPool = mariadb.createPool({
  ...wpConnectionConfig,
  connectTimeout: 10000,
  acquireTimeout: 30000,
});

console.log('WordPress DB connection target:');
console.log(`  host:     ${wpConnectionConfig.host}`);
console.log(`  port:     ${wpConnectionConfig.port}`);
console.log(`  database: ${wpConnectionConfig.database}`);
console.log(`  user:     ${wpConnectionConfig.user}`);
console.log('  password: [hidden]\n');

// ─── WordPress row shapes (loosely typed — this is a one-time script) ───────

interface WpPostRow {
  ID: number;
  post_author: number;
  post_date: Date | null;
  post_date_gmt: Date | null;
  post_modified: Date | null;
  post_content: string;
  post_title: string;
  post_excerpt: string;
  post_name: string;
}

interface WpUserRow {
  ID: number;
  user_email: string;
  display_name: string;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

/** This source WordPress DB's post_content isn't clean editor output — it's
 * a full rendered-page capture, so every post is wrapped in the theme's date/
 * share-buttons/author-label header and the site footer's contact form
 * (address + WPForms markup), all baked directly into the column. The actual
 * article, underneath that, is still genuine Gutenberg content and — unlike
 * the surrounding chrome — is reliably wrapped in `<!-- wp:... -->` /
 * `<!-- /wp:... -->` block comments, so slicing between the first opening and
 * last closing comment isolates it. Falls back to the untrimmed html if a
 * post doesn't have those markers (verified present on every post in this
 * dataset, but a future WP export might differ). */
function extractGutenbergContent(html: string): string {
  const start = html.indexOf('<!-- wp:');
  if (start === -1) return html;
  const lastCloseStart = html.lastIndexOf('<!-- /wp:');
  if (lastCloseStart === -1 || lastCloseStart < start) return html.slice(start);
  const closeTagEnd = html.indexOf('-->', lastCloseStart);
  const end = closeTagEnd === -1 ? html.length : closeTagEnd + 3;
  return html.slice(start, end);
}

/** Strips the WP-specific cruft (lazy-load/srcset attrs) the old
 * cleanWPContent() used to before this migration existed — the rest of the
 * markup (headings, figures, tables, wp-block-* classes) passes through
 * as-is, since the html block + the site's WP-Gutenberg-matching .prose CSS
 * are designed to render it directly. Security sanitization (script/style/
 * event-handler stripping) already happens automatically on every render
 * via sanitizeBlockHtml() in src/lib/blocks/renderHtml.ts — no need to
 * duplicate that here. */
function cleanWpHtml(html: string): string {
  return extractGutenbergContent(html || '')
    .replace(/\sloading="lazy"/g, '')
    .replace(/\sdecoding="async"/g, '')
    .replace(/\ssrcset="[^"]*"/g, '')
    .replace(/\ssizes="[^"]*"/g, '');
}

function stripHtml(html: string): string {
  return (html || '')
    .replace(/<[^>]*>/g, '')
    .replace(/&hellip;/g, '...')
    .replace(/&amp;/g, '&')
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .trim();
}

/** post_date_gmt is sometimes WordPress's zero-date placeholder — fall back
 * to the site-local post_date when that happens, and to "now" only if both
 * are missing entirely. */
function resolvePublishedAt(gmt: Date | null, local: Date | null): Date {
  if (gmt && gmt.getFullYear() > 1971) return gmt;
  if (local && local.getFullYear() > 1971) return local;
  return new Date();
}

// ─── Author cache (WP user ID -> our Author.id) ─────────────────────────────

const authorCache = new Map<number, string>();

async function findOrCreateAuthor(wpUserId: number): Promise<string | null> {
  if (authorCache.has(wpUserId)) return authorCache.get(wpUserId)!;

  const [user] = await wpPool.query<WpUserRow[]>(
    `SELECT ID, user_email, display_name FROM ${WP_PREFIX}users WHERE ID = ?`,
    [wpUserId]
  );
  if (!user) return null;

  // Reuse an existing Author if one already matches by email or exact name —
  // avoids creating duplicates for authors an admin already set up by hand.
  const existing = user.user_email
    ? await prisma.author.findFirst({ where: { email: user.user_email } })
    : await prisma.author.findFirst({ where: { name: user.display_name } });

  if (existing) {
    authorCache.set(wpUserId, existing.id);
    return existing.id;
  }

  const slug = await uniqueSlug(slugify(user.display_name || `author-${wpUserId}`), async (s) =>
    Boolean(await prisma.author.findUnique({ where: { slug: s } }))
  );
  const created = await prisma.author.create({
    data: { name: user.display_name || 'Unknown', slug, email: user.user_email || null },
  });
  authorCache.set(wpUserId, created.id);
  return created.id;
}

// ─── Per-post lookups ───────────────────────────────────────────────────────

async function getTerms(postId: number): Promise<{ categories: string[]; tags: string[] }> {
  const rows = await wpPool.query<{ name: string; taxonomy: string }[]>(
    `SELECT t.name AS name, tt.taxonomy AS taxonomy
     FROM ${WP_PREFIX}term_relationships tr
     JOIN ${WP_PREFIX}term_taxonomy tt ON tt.term_taxonomy_id = tr.term_taxonomy_id
     JOIN ${WP_PREFIX}terms t ON t.term_id = tt.term_id
     WHERE tr.object_id = ? AND tt.taxonomy IN ('category', 'post_tag')`,
    [postId]
  );
  return {
    categories: rows.filter((r) => r.taxonomy === 'category').map((r) => r.name),
    tags: rows.filter((r) => r.taxonomy === 'post_tag').map((r) => r.name),
  };
}

async function getYoastMeta(postId: number): Promise<{ metaTitle?: string; metaDescription?: string }> {
  const rows = await wpPool.query<{ meta_key: string; meta_value: string }[]>(
    `SELECT meta_key, meta_value FROM ${WP_PREFIX}postmeta
     WHERE post_id = ? AND meta_key IN ('_yoast_wpseo_title', '_yoast_wpseo_metadesc')`,
    [postId]
  );
  const byKey = Object.fromEntries(rows.map((r) => [r.meta_key, r.meta_value]));
  return {
    metaTitle: byKey['_yoast_wpseo_title'] || undefined,
    metaDescription: byKey['_yoast_wpseo_metadesc'] || undefined,
  };
}

async function getFeaturedImage(postId: number): Promise<string | null> {
  const [thumb] = await wpPool.query<{ meta_value: string }[]>(
    `SELECT meta_value FROM ${WP_PREFIX}postmeta WHERE post_id = ? AND meta_key = '_thumbnail_id'`,
    [postId]
  );
  if (!thumb?.meta_value) return null;

  const [attachment] = await wpPool.query<{ guid: string }[]>(
    `SELECT guid FROM ${WP_PREFIX}posts WHERE ID = ? AND post_type = 'attachment'`,
    [Number(thumb.meta_value)]
  );
  return attachment?.guid || null;
}

// ─── Main ───────────────────────────────────────────────────────────────────

async function main() {
  console.log('--- Vareweb WordPress Migration ---');

  console.log('Testing WordPress DB connection...');
  try {
    const testConn = await wpPool.getConnection();
    await testConn.query('SELECT 1');
    await testConn.release();
    console.log('WordPress DB connection OK.\n');
  } catch (err) {
    console.error(
      '\nCould not connect to the WordPress database — this is a connectivity/' +
        'network problem, not a bug in the migration itself. In order of likelihood:\n' +
        '  1. Hostinger Remote MySQL access list: hPanel -> Databases -> Remote MySQL\n' +
        `     must have the public IP of the machine running this script added for\n` +
        `     database "${wpConnectionConfig.database}". Without it, Hostinger silently\n` +
        '     drops the connection (which is what a client-side timeout looks like).\n' +
        '  2. Double-check host/port/database/user above against the WordPress site\'s\n' +
        '     actual wp-config.php DB_HOST/DB_NAME/DB_USER (WORDPRESS_DATABASE_URL may\n' +
        '     be stale or pointing at the wrong server).\n' +
        '  3. A local/corporate firewall or VPN on this machine blocking outbound\n' +
        '     traffic to that host on port 3306.\n'
    );
    console.error('Underlying error:', err instanceof Error ? err.message : err);
    process.exit(1);
  }

  const posts = await wpPool.query<WpPostRow[]>(
    `SELECT ID, post_author, post_date, post_date_gmt, post_modified, post_content,
            post_title, post_excerpt, post_name
     FROM ${WP_PREFIX}posts
     WHERE post_type = 'post' AND post_status = 'publish'
     ORDER BY post_date ASC`
  );

  console.log(`Found ${posts.length} published posts in WordPress.\n`);

  let imported = 0;
  let skipped = 0;
  let failed = 0;

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    const progress = `[${i + 1}/${posts.length}]`;

    try {
      const slug = slugify(post.post_name || post.post_title);

      const alreadyExists = await prisma.blogPost.findUnique({ where: { slug } });
      if (alreadyExists) {
        console.log(`${progress} Skipped (slug already exists): "${post.post_title}" -> /blog/${slug}`);
        skipped++;
        continue;
      }

      const [authorId, { categories, tags }, { metaTitle, metaDescription }, featuredImage] = await Promise.all([
        findOrCreateAuthor(post.post_author),
        getTerms(post.ID),
        getYoastMeta(post.ID),
        getFeaturedImage(post.ID),
      ]);

      const contentBlock: HtmlBlock = {
        id: newBlockId(),
        type: 'html',
        html: cleanWpHtml(post.post_content),
      };

      const publishedAt = resolvePublishedAt(post.post_date_gmt, post.post_date);

      await prisma.blogPost.create({
        data: {
          slug,
          title: post.post_title,
          excerpt: post.post_excerpt ? stripHtml(post.post_excerpt) : null,
          content: [contentBlock] as unknown as Prisma.InputJsonValue,
          featuredImage: featuredImage || null,
          category: categories.length ? categories.join(', ') : null,
          tags: tags.length ? tags.join(', ') : null,
          status: PostStatus.PUBLISHED,
          metaTitle: metaTitle || null,
          metaDescription: metaDescription || null,
          authorId,
          publishedAt,
          createdAt: publishedAt,
        },
      });

      console.log(`${progress} Imported: "${post.post_title}" -> /blog/${slug}`);
      imported++;
    } catch (err) {
      console.error(`${progress} FAILED: "${post.post_title}" (WP ID ${post.ID}):`, err instanceof Error ? err.message : err);
      failed++;
    }
  }

  console.log('\n--- Migration complete ---');
  console.log(`Imported: ${imported}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Failed: ${failed}`);
}

main()
  .catch((err) => {
    console.error('Migration aborted:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    await wpPool.end();
  });
