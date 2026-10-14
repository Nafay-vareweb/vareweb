import { createHash, timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { runDueJobs, runJobNow } from '@/lib/server/jobs/runner';

export const dynamic = 'force-dynamic';

// External trigger for the background jobs — for hosts where an in-process
// timer can't be relied on (serverless, or if SCHEDULER_ENABLED=false).
// Call every few minutes with:  Authorization: Bearer <CRON_SECRET>
// Optional ?job=email.queue|promo.schedule|maintenance runs one job now.
// The secret is only accepted from a header, never the query string, so it
// doesn't end up in access logs.

function authorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const header = req.headers.get('authorization') ?? '';
  const provided = header.startsWith('Bearer ') ? header.slice(7) : (req.headers.get('x-cron-secret') ?? '');
  if (!provided) return false;
  const a = createHash('sha256').update(provided).digest();
  const b = createHash('sha256').update(secret).digest();
  return timingSafeEqual(a, b);
}

async function handle(req: NextRequest) {
  if (!process.env.CRON_SECRET) {
    return NextResponse.json({ ok: false, error: 'CRON_SECRET is not configured on the server.' }, { status: 503 });
  }
  if (!authorized(req)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const job = req.nextUrl.searchParams.get('job');
  const results = job ? [await runJobNow(job, 'cron')] : await runDueJobs('cron');
  const failed = results.some((r) => r.status === 'failed' || r.status === 'unknown-job');
  return NextResponse.json({ ok: !failed, results }, { status: failed ? 500 : 200 });
}

export const GET = handle;
export const POST = handle;
