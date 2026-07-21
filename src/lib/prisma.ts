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
// straight through silently breaks in production's bundled build ("error
// parsing connection string, format must be 'mariadb://...'").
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

function createPrismaClient(): PrismaClient {
  const adapter = new PrismaMariaDb(parseDatabaseUrl(process.env.DATABASE_URL ?? ''));
  return new PrismaClient({ adapter });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// Built lazily, on first actual property access, NOT at module-import time.
// `next build` has a "collecting page data" step that imports every route
// module (including this one, transitively) before the full runtime
// environment is available, so `DATABASE_URL` reads as empty right then —
// eagerly parsing it there throws `Invalid URL` and kills the whole build,
// even though the real server has the env fully loaded moments later. A
// Proxy defers the actual connection setup until a request handler first
// touches the client, safely past that build-time phase.
export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    if (!globalForPrisma.prisma) {
      globalForPrisma.prisma = createPrismaClient();
    }
    return Reflect.get(globalForPrisma.prisma, prop, receiver);
  },
});
