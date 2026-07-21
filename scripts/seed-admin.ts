// Creates (or resets the password of) the single admin login used at
// /admin/login. Run with: npm run seed:admin
//
// Self-contained on purpose (constructs its own Prisma client via relative
// imports) so it doesn't depend on the `@/*` path alias being resolved by
// whatever runs this script outside of Next.js's own bundler.
import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

// Parsed into an options object rather than handed to PrismaMariaDb as a raw
// "mysql://..." string — the mariadb driver's own string parser only accepts
// a "mariadb://" scheme (see src/lib/prisma.ts for the full explanation).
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

async function main() {
  const email = process.env.ADMIN_EMAIL || 'admin@vareweb.com';
  const password = process.env.ADMIN_PASSWORD || 'admin123';
  const name = process.env.ADMIN_NAME || 'Administrator';

  console.log('--- Vareweb Admin Seed ---');
  console.log(`Email: ${email}`);

  const adapter = new PrismaMariaDb(parseDatabaseUrl(process.env.DATABASE_URL ?? ''));
  const prisma = new PrismaClient({ adapter });

  const passwordHash = await bcrypt.hash(password, 12);

  const existing = await prisma.adminUser.findUnique({ where: { email } });
  if (existing) {
    await prisma.adminUser.update({ where: { email }, data: { passwordHash, name } });
    console.log(`Updated existing admin user "${email}".`);
  } else {
    await prisma.adminUser.create({ data: { email, passwordHash, name } });
    console.log(`Created admin user "${email}".`);
  }

  console.log('Log in with the ADMIN_EMAIL / ADMIN_PASSWORD from your .env at /admin/login');
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error('Failed to seed admin user:', err);
  process.exitCode = 1;
});
