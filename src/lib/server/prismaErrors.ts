import { Prisma } from '@/generated/prisma/client';

/** True when a write hit a unique index (Prisma P2002) — i.e. a duplicate. */
export function isUniqueViolation(err: unknown): boolean {
  return err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002';
}

/** True when an update/delete targeted a row that doesn't exist (P2025). */
export function isRecordNotFound(err: unknown): boolean {
  return err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025';
}
