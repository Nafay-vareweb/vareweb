import { randomUUID } from 'crypto';
import { hostname } from 'os';
import { prisma } from '@/lib/prisma';

// Lease-based mutex in the database: a job runs on at most one process at a
// time even with several app instances (PM2 cluster, containers) or the cron
// route and the in-process timer firing together. A crashed holder's lease
// simply expires, so a lock can never be stuck forever.

const OWNER = `${hostname()}:${process.pid}:${randomUUID().slice(0, 8)}`;

export async function acquireJobLock(name: string, ttlMs: number): Promise<boolean> {
  const now = new Date();
  await prisma.jobLock.createMany({ data: [{ name, owner: '', lockedUntil: new Date(0) }], skipDuplicates: true });
  const { count } = await prisma.jobLock.updateMany({
    where: { name, lockedUntil: { lt: now } },
    data: { owner: OWNER, lockedUntil: new Date(now.getTime() + ttlMs) },
  });
  return count === 1;
}

export async function releaseJobLock(name: string): Promise<void> {
  await prisma.jobLock.updateMany({ where: { name, owner: OWNER }, data: { lockedUntil: new Date(0) } });
}
