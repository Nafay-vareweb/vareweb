import { runDueJobs } from '@/lib/server/jobs/runner';

// In-process scheduler for the long-running `next start` server this app is
// deployed as (Caddy -> localhost:3000). Started once from
// src/instrumentation.ts. Every tick only *checks* which jobs are due; the
// jobs themselves are idempotent and DB-locked, so running this alongside
// the /api/cron/run endpoint (or on several instances) is safe.
//
// SCHEDULER_ENABLED=false turns it off (e.g. if an external cron calls
// /api/cron/run instead); in development it's off unless set to true.

const TICK_MS = 60_000;
const FIRST_TICK_DELAY_MS = 20_000;

declare global {
  var __varewebSchedulerStarted: boolean | undefined;
}

export function schedulerEnabled(): boolean {
  const flag = (process.env.SCHEDULER_ENABLED ?? '').toLowerCase();
  if (flag === 'false' || flag === '0' || flag === 'off') return false;
  if (flag === 'true' || flag === '1' || flag === 'on') return true;
  return process.env.NODE_ENV === 'production';
}

export function startBackgroundScheduler(): void {
  if (globalThis.__varewebSchedulerStarted) return;
  if (!schedulerEnabled()) {
    console.info('[jobs] in-process scheduler disabled (set SCHEDULER_ENABLED=true to enable)');
    return;
  }
  globalThis.__varewebSchedulerStarted = true;

  const tick = async () => {
    try {
      const results = await runDueJobs('interval');
      const failed = results.filter((r) => r.status === 'failed');
      if (failed.length) console.error('[jobs] tick finished with failures', failed);
    } catch (err) {
      console.error('[jobs] scheduler tick failed', err);
    }
  };

  const first = setTimeout(tick, FIRST_TICK_DELAY_MS);
  const interval = setInterval(tick, TICK_MS);
  // Never keep the process alive just for the scheduler.
  first.unref?.();
  interval.unref?.();
  console.info(`[jobs] in-process scheduler started (tick every ${TICK_MS / 1000}s)`);
}
