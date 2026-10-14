// Next.js calls register() once per server process at startup.
// Starts the background job scheduler (email queue retries, US-holiday promo
// campaigns, nightly maintenance) — Node runtime only, never during build.
export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;
  if (process.env.NEXT_PHASE === 'phase-production-build') return;
  const { startBackgroundScheduler } = await import('./lib/server/jobs/scheduler');
  startBackgroundScheduler();
}
