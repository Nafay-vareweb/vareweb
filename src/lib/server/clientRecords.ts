import { prisma } from '@/lib/prisma';

// Shared by the admin and employee-portal "get one client" routes, so the
// Prisma include shape (and passwordHash omission) is defined once instead
// of tripled across /api/admin/clients/[id], /api/portal/clients/[id], and
// (implicitly, via its own simpler query) /api/client-portal/*.
export async function getClientWithDetails(id: string) {
  return prisma.client.findUnique({
    where: { id },
    omit: { passwordHash: true },
    include: {
      project: true,
      updates: {
        orderBy: { createdAt: 'desc' },
        include: { replies: { orderBy: { createdAt: 'asc' } } },
      },
      files: { orderBy: { createdAt: 'desc' } },
    },
  });
}
