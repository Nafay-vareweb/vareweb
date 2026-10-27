import { prisma } from '@/lib/prisma';
import type { Prisma } from '@/generated/prisma/client';
import { acquireJobLock, releaseJobLock } from '@/lib/server/jobs/lock';
import { processEmailQueue, purgeOldEmailBodies } from '@/lib/server/email/outbox';
import { runPromoScheduler } from '@/lib/server/promo/automation';
import { runNewsletterSequencer } from '@/lib/server/newsletter/automation';
import { purgeDeletedNotifications, reconcileLegacyAnnouncementNotifications } from '@/lib/server/notifications';
import { purgeExpiredRateLimits } from '@/lib/server/rateLimit';

export type JobTrigger = 'interval' | 'cron' | 'manual';

interface JobDefinition {
  name: string;
  description: string;
  /** How often the job is due. */
  intervalMs: number;
  /** Lock lease; longer than the job could ever take. */
  lockTtlMs: number;
  /** Record each run in JobRun (skipped for the every-minute email queue). */
  record: boolean;
  run: () => Promise<unknown>;
}

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

export const JOBS: JobDefinition[] = [
  {
    name: 'email.queue',
    description: 'Sends queued emails and retries deferred ones',
    intervalMs: MINUTE,
    lockTtlMs: 5 * MINUTE,
    record: false,
    run: () => processEmailQueue(),
  },
  {
    name: 'promo.schedule',
    description: 'Creates and re-times automatic US-holiday promo campaigns',
    intervalMs: HOUR,
    lockTtlMs: 10 * MINUTE,
    record: true,
    run: () => runPromoScheduler(),
  },
  {
    name: 'newsletter.sequencer',
    description: 'Advances the welcome series and sends the next ongoing-cadence issue',
    intervalMs: MINUTE,
    lockTtlMs: 5 * MINUTE,
    record: true,
    run: () => runNewsletterSequencer(),
  },
  {
    name: 'maintenance',
    description: 'Purges dismissed notifications, old email bodies and expired rate-limit counters, repairs legacy data',
    intervalMs: 24 * HOUR,
    lockTtlMs: 30 * MINUTE,
    record: true,
    run: async () => {
      const legacy = await reconcileLegacyAnnouncementNotifications();
      const purgedNotifications = await purgeDeletedNotifications(30);
      const purgedEmailBodies = await purgeOldEmailBodies(90);
      const prunedRuns = await prisma.jobRun.deleteMany({ where: { startedAt: { lt: new Date(Date.now() - 60 * 24 * HOUR) } } });
      const purgedRateLimits = await purgeExpiredRateLimits();
      return { legacy, purgedNotifications, purgedEmailBodies, prunedRuns: prunedRuns.count, purgedRateLimits };
    },
  },
];

export interface JobResult {
  name: string;
  status: 'success' | 'failed' | 'locked' | 'not-due' | 'unknown-job';
  detail?: unknown;
  error?: string;
}

// In-process guard on top of the DB lock: a slow tick never overlaps itself.
const running = new Set<string>();

async function execute(job: JobDefinition, trigger: JobTrigger): Promise<JobResult> {
  if (running.has(job.name)) return { name: job.name, status: 'locked' };
  running.add(job.name);
  try {
    const acquired = await acquireJobLock(job.name, job.lockTtlMs);
    if (!acquired) return { name: job.name, status: 'locked' };

    const run = job.record
      ? await prisma.jobRun.create({ data: { name: job.name, trigger, status: 'RUNNING' }, select: { id: true } })
      : null;
    try {
      const detail = await job.run();
      if (run) {
        await prisma.jobRun.update({
          where: { id: run.id },
          data: { status: 'SUCCESS', finishedAt: new Date(), detail: (detail ?? null) as Prisma.InputJsonValue },
        });
      }
      return { name: job.name, status: 'success', detail };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`[jobs] ${job.name} failed`, err);
      if (run) {
        await prisma.jobRun
          .update({ where: { id: run.id }, data: { status: 'FAILED', finishedAt: new Date(), error: message.slice(0, 4000) } })
          .catch(() => {});
      }
      return { name: job.name, status: 'failed', error: message };
    } finally {
      await releaseJobLock(job.name).catch(() => {});
    }
  } finally {
    running.delete(job.name);
  }
}

async function isDue(job: JobDefinition, now: Date): Promise<boolean> {
  if (!job.record) return true;
  const last = await prisma.jobRun.findFirst({
    where: { name: job.name, status: { in: ['SUCCESS', 'FAILED'] } },
    orderBy: { startedAt: 'desc' },
    select: { startedAt: true },
  });
  return !last || now.getTime() - last.startedAt.getTime() >= job.intervalMs;
}

/** Runs every job whose interval has elapsed. Safe to call as often as you like. */
export async function runDueJobs(trigger: JobTrigger): Promise<JobResult[]> {
  const now = new Date();
  const results: JobResult[] = [];
  for (const job of JOBS) {
    try {
      if (!(await isDue(job, now))) {
        results.push({ name: job.name, status: 'not-due' });
        continue;
      }
      results.push(await execute(job, trigger));
    } catch (err) {
      console.error(`[jobs] ${job.name} could not run`, err);
      results.push({ name: job.name, status: 'failed', error: err instanceof Error ? err.message : String(err) });
    }
  }
  return results;
}

/** Runs one job now, regardless of its schedule (admin "Run now", cron ?job=). */
export async function runJobNow(name: string, trigger: JobTrigger): Promise<JobResult> {
  const job = JOBS.find((j) => j.name === name);
  if (!job) return { name, status: 'unknown-job' };
  return execute(job, trigger);
}

export async function lastJobRuns(name: string, take = 5) {
  return prisma.jobRun.findMany({ where: { name }, orderBy: { startedAt: 'desc' }, take });
}
