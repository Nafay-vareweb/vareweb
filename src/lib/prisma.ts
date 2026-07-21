// The "prisma-client" generator doesn't emit an index/package.json for its
// output folder, so the concrete file must be imported directly.
import { PrismaClient } from '@/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

// Prisma 7 requires an explicit driver adapter — there is no schema-level
// datasource url anymore. The mariadb driver speaks MySQL's wire protocol,
// so it works against Hostinger MySQL too.
//
// Deliberately parsed into an options object rather than handed to
// PrismaMariaDb as a raw "mysql://..." string: the mariadb driver's own
// string parser only accepts a "mariadb://" scheme, and passing "mysql://"
// straight through silently breaks in production's bundled build (it
// happened to work in `next dev`, but failed in `next build` with
// "error parsing connection string, format must be 'mariadb://...'").
// Parsing it ourselves sidesteps that scheme check entirely.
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

function createPrismaClient() {
  const adapter = new PrismaMariaDb(parseDatabaseUrl(process.env.DATABASE_URL ?? ''));
  return new PrismaClient({ adapter });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
