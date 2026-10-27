// One-time (idempotent) data backfill for the dashboard/notifications/leads/
// blog overhaul. Safe to run any number of times. Run AFTER `npm run db:push`:
//
//   npm run backfill                 # notifications + lead search text
//   npm run backfill -- --images     # also record existing blog image sizes
//   npm run backfill:newsletter      # also migrate existing NEWSLETTER leads to subscribers
//   npm run backfill -- --dry-run    # report only, change nothing
//
// The notification repair also runs automatically (per employee on their
// first bell load, and nightly), so this script is a convenience, not a
// requirement.
import 'dotenv/config';
import sharp from 'sharp';
import { prisma } from '@/lib/prisma';
import { reconcileLegacyAnnouncementNotifications } from '@/lib/server/notifications';
import { buildSearchText } from '@/lib/server/leads';
import { generateNewsletterToken } from '@/lib/server/newsletter/tokens';

const DRY_RUN = process.argv.includes('--dry-run');
const WITH_IMAGES = process.argv.includes('--images');
const WITH_NEWSLETTER = process.argv.includes('--newsletter');

async function notifications() {
  const legacy = await prisma.notification.count({ where: { type: 'ANNOUNCEMENT', announcementId: null } });
  console.log(`Announcement notifications without a link: ${legacy}`);
  if (legacy === 0 || DRY_RUN) return;
  const result = await reconcileLegacyAnnouncementNotifications();
  console.log(`  linked to their announcement: ${result.linked}, removed as orphans of deleted announcements: ${result.removed}`);
}

async function leadSearchText() {
  const rows = await prisma.lead.findMany({
    where: { searchText: null },
    select: { id: true, name: true, email: true, phone: true, payload: true },
  });
  console.log(`Leads missing search text: ${rows.length}`);
  if (DRY_RUN) return;
  for (const r of rows) {
    const payload = (r.payload && typeof r.payload === 'object' && !Array.isArray(r.payload) ? r.payload : {}) as Record<string, unknown>;
    await prisma.lead.update({ where: { id: r.id }, data: { searchText: buildSearchText({ ...r, payload }) } });
  }
  if (rows.length) console.log(`  updated ${rows.length}`);
}

async function imageSizes() {
  const posts = await prisma.blogPost.findMany({
    where: { featuredImage: { not: null }, featuredImageWidth: null },
    select: { id: true, slug: true, featuredImage: true },
  });
  console.log(`Blog posts with a featured image but no recorded size: ${posts.length}${WITH_IMAGES ? '' : ' (pass --images to probe them)'}`);
  if (!WITH_IMAGES || DRY_RUN) return;
  let ok = 0;
  for (const p of posts) {
    try {
      const res = await fetch(p.featuredImage!, { signal: AbortSignal.timeout(20_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const meta = await sharp(Buffer.from(await res.arrayBuffer())).metadata();
      if (!meta.width || !meta.height) throw new Error('no dimensions');
      // EXIF orientations 5-8 swap the displayed width/height.
      const swap = (meta.orientation ?? 1) >= 5;
      await prisma.blogPost.update({
        where: { id: p.id },
        data: { featuredImageWidth: swap ? meta.height : meta.width, featuredImageHeight: swap ? meta.width : meta.height },
      });
      ok++;
    } catch (err) {
      console.warn(`  ${p.slug}: ${err instanceof Error ? err.message : err}`);
    }
  }
  console.log(`  recorded sizes for ${ok} of ${posts.length}`);
}

// One-time migration: every pre-existing NEWSLETTER lead becomes a
// NewsletterSubscriber enrolled straight onto the ongoing cadence — they
// already subscribed once (and got the old auto-reply), so they skip both
// double opt-in and the 7-day welcome series. Earliest lead per email wins;
// an address that already has a subscriber row is left untouched, so this
// is safe to run again after new signups have come in.
async function newsletterSubscribers() {
  if (!WITH_NEWSLETTER) {
    console.log('Pre-existing newsletter leads not migrated (pass --newsletter to migrate them to NewsletterSubscriber).');
    return;
  }
  const leads = await prisma.lead.findMany({
    where: { type: 'NEWSLETTER', email: { not: null } },
    select: { id: true, email: true, name: true, createdAt: true },
    orderBy: { createdAt: 'asc' },
  });
  const seen = new Set<string>();
  let created = 0;
  let skipped = 0;
  for (const lead of leads) {
    const email = lead.email!.trim().toLowerCase();
    if (!email || seen.has(email)) {
      skipped++;
      continue;
    }
    seen.add(email);
    if (await prisma.newsletterSubscriber.findUnique({ where: { email }, select: { id: true } })) {
      skipped++;
      continue;
    }
    if (DRY_RUN) {
      created++;
      continue;
    }
    await prisma.newsletterSubscriber.create({
      data: {
        email,
        name: lead.name ?? null,
        leadId: lead.id,
        status: 'ACTIVE',
        stage: 'ONGOING',
        welcomeDay: 7,
        nextSendAt: null,
        confirmedAt: lead.createdAt,
        unsubscribeToken: generateNewsletterToken(),
        source: 'BACKFILL',
      },
    });
    created++;
  }
  console.log(`NEWSLETTER leads: ${leads.length} -> migrated ${created}, skipped ${skipped} (already had a subscriber row or duplicate email)`);
}

async function main() {
  console.log(`--- Vareweb backfill${DRY_RUN ? ' (dry run)' : ''} ---`);
  await notifications();
  await leadSearchText();
  await imageSizes();
  await newsletterSubscribers();
  console.log('Done.');
}

main()
  .catch((err) => {
    console.error('Backfill failed:', err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
