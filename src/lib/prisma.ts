// The "prisma-client" generator doesn't emit an index/package.json for its
// output folder, so the concrete file must be imported directly.
import { PrismaClient } from '@/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

// Prisma 7 requires an explicit driver adapter — there is no schema-level
// datasource url anymore. The mariadb driver speaks MySQL's wire protocol,
// so it works against Hostinger MySQL too, and it accepts a plain
// connection string (the same DATABASE_URL used by `prisma db push`).
function createPrismaClient() {
  const adapter = new PrismaMariaDb(process.env.DATABASE_URL ?? '');
  return new PrismaClient({ adapter });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
