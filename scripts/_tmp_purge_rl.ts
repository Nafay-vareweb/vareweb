import { prisma } from '@/lib/prisma';
prisma.rateLimit.deleteMany({}).then((r) => console.log('rate-limit rows cleared:', r.count)).finally(() => prisma.$disconnect());
