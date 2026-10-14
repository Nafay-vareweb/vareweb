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
  if (!databaseUrl) {
    // A bare "Invalid URL" from new URL('') is meaningless to debug against —
    // this is almost always a missing DATABASE_URL in the server's actual
    // environment (not just a code issue), most commonly because .env is
    // gitignored and was never created directly on the deploy target.
    throw new Error(
      'DATABASE_URL is not set. If this is happening in production, create a .env file ' +
        '(or set it via your host\'s environment-variables panel) directly on that server — ' +
        'it is gitignored, so it never travels with a git-based deploy.'
    );
  }
  const url = new URL(databaseUrl);
  return {
    host: url.hostname,
    port: url.port ? Number(url.port) : 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, ''),
    connectionLimit: 5,
    // The database server closes connections that sit idle for 300s
    // (wait_timeout). The pool's default is to keep idle connections for
    // 1800s, so after a quiet spell it handed out sockets the server had
    // already closed and the first query failed with ECONNRESET. Releasing
    // idle connections well before the server does avoids that.
    idleTimeout: 120,
    connectTimeout: 10_000,
  };
}

// Read-only operations that are safe to repeat once if the connection
// dropped underneath them (writes are never retried — they might have run).
const RETRYABLE_OPERATIONS = new Set([
  'findUnique',
  'findUniqueOrThrow',
  'findFirst',
  'findFirstOrThrow',
  'findMany',
  'count',
  'aggregate',
  'groupBy',
  '$queryRaw',
]);
const CONNECTION_ERROR_CODES = new Set(['ECONNRESET', 'EPIPE', 'ETIMEDOUT', 'P1001', 'P1017', 'ER_SOCKET_UNEXPECTED_CLOSE', 'ER_CONNECTION_KILLED']);

function isDroppedConnection(err: unknown): boolean {
  const code = (err as { code?: unknown } | null)?.code;
  if (typeof code === 'string' && CONNECTION_ERROR_CODES.has(code)) return true;
  const message = err instanceof Error ? err.message : '';
  return /ECONNRESET|EPIPE|socket has unexpectedly been closed|connection closed|server has closed the connection/i.test(message);
}

function createPrismaClient(): PrismaClient {
  const adapter = new PrismaMariaDb(parseDatabaseUrl(process.env.DATABASE_URL ?? ''));
  const client = new PrismaClient({ adapter });
  return client.$extends({
    query: {
      async $allOperations({ operation, args, query }) {
        try {
          return await query(args);
        } catch (err) {
          if (!RETRYABLE_OPERATIONS.has(operation) || !isDroppedConnection(err)) throw err;
          console.warn(`[prisma] ${operation} hit a dropped database connection — retrying once`);
          return query(args);
        }
      },
    },
  }) as unknown as PrismaClient;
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
