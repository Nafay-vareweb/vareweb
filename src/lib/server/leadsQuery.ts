import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import type { Prisma, Lead } from '@/generated/prisma/client';
import {
  INTERNAL_PAYLOAD_KEYS,
  LEAD_STATUS_IDS,
  LEAD_TYPES,
  TERMINAL_LEAD_STATUSES,
  leadCompany,
  type LeadTypeId,
} from '@/lib/leads';
import { civilDateInZone, zonedTimeToUtc } from '@/lib/promo/usEvents';

// Shared by /api/admin/leads* and /api/portal/leads* so filtering, paging
// and the response shape are identical — only the scope (which lead types,
// who "me" is, what the caller may change) differs per route.

const STATUS_FILTERS = [...LEAD_STATUS_IDS, 'open'] as const;

export const leadListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10_000).default(1),
  pageSize: z.coerce.number().int().min(5).max(100).default(25),
  q: z.string().trim().max(120).optional(),
  type: z.enum(LEAD_TYPES).optional(),
  status: z.enum(STATUS_FILTERS).optional(),
  // 'me' | 'unassigned' | 'assigned' | <employeeId>
  assigned: z.string().trim().max(64).optional(),
  followUp: z.enum(['overdue', 'today', 'upcoming', 'scheduled', 'none']).optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  sort: z.enum(['newest', 'oldest', 'name', 'status', 'followUp']).default('newest'),
  // Client's IANA zone, so "due today" means today where the user is.
  tz: z.string().trim().max(64).optional(),
});

export type LeadListQuery = z.infer<typeof leadListQuerySchema>;

export interface LeadScope {
  /** Lead types the caller may see. Undefined = all (admin). */
  allowedTypes?: LeadTypeId[];
  /** Employee id behind "assigned=me" (portal). */
  meId?: string;
}

function startOfTodayUtc(timeZone: string | undefined, now: Date): Date {
  // Midnight "today" in the caller's zone (DST-correct), as a UTC instant.
  try {
    const zone = timeZone || 'UTC';
    return zonedTimeToUtc(civilDateInZone(now, zone), zone);
  } catch {
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  }
}

function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (c) => '\\' + c);
}

/**
 * Lead ids matching a free-text search.
 *
 * Deliberately raw SQL: Prisma compiles `contains` to
 * `LIKE CONCAT('%', ?, '%')`. On this MariaDB connection bound parameters
 * arrive as utf8mb4_general_ci while literals and columns are
 * utf8mb4_unicode_ci, so the CONCAT produces a collation-less utf8mb4_bin
 * value and the server rejects the comparison ("Illegal mix of
 * collations", error 1267). A plain `column LIKE ?` with the wildcards
 * inside the parameter has no CONCAT, so the column's case-insensitive
 * collation applies. Works the same on MySQL.
 */
export async function searchLeadIds(q: string, limit = 5000): Promise<string[]> {
  const pattern = '%' + escapeLike(q.trim().toLowerCase()) + '%';
  const rows = await prisma.$queryRaw<Array<{ id: string }>>`
    SELECT id FROM Lead
    WHERE searchText LIKE ${pattern} OR name LIKE ${pattern} OR email LIKE ${pattern} OR phone LIKE ${pattern}
    ORDER BY createdAt DESC
    LIMIT ${limit}`;
  return rows.map((r) => r.id);
}

export function buildLeadWhere(
  query: LeadListQuery,
  scope: LeadScope,
  now = new Date(),
  searchIds?: string[]
): Prisma.LeadWhereInput {
  const and: Prisma.LeadWhereInput[] = [];

  if (scope.allowedTypes) and.push({ type: { in: scope.allowedTypes } });
  if (query.type) and.push({ type: query.type });

  if (query.status === 'open') and.push({ status: { notIn: TERMINAL_LEAD_STATUSES } });
  else if (query.status) and.push({ status: query.status });

  if (query.assigned === 'me' && scope.meId) and.push({ assignedToId: scope.meId });
  else if (query.assigned === 'unassigned') and.push({ assignedToId: null });
  else if (query.assigned === 'assigned') and.push({ assignedToId: { not: null } });
  else if (query.assigned && query.assigned !== 'me') and.push({ assignedToId: query.assigned });

  if (query.from || query.to) {
    and.push({ createdAt: { ...(query.from ? { gte: new Date(query.from) } : {}), ...(query.to ? { lte: new Date(query.to) } : {}) } });
  }

  if (query.followUp) {
    const todayStart = startOfTodayUtc(query.tz, now);
    const tomorrowStart = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);
    const open = { status: { notIn: TERMINAL_LEAD_STATUSES } };
    if (query.followUp === 'overdue') and.push({ ...open, followUpAt: { lt: now } });
    if (query.followUp === 'today') and.push({ ...open, followUpAt: { gte: todayStart, lt: tomorrowStart } });
    if (query.followUp === 'upcoming') and.push({ ...open, followUpAt: { gte: now, lt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000) } });
    if (query.followUp === 'scheduled') and.push({ followUpAt: { not: null } });
    if (query.followUp === 'none') and.push({ followUpAt: null });
  }

  // Free-text search is resolved to ids up front by searchLeadIds (see its
  // comment for why it can't be a Prisma `contains` filter).
  if (query.q && searchIds) and.push({ id: { in: searchIds } });

  return and.length ? { AND: and } : {};
}

function orderByFor(sort: LeadListQuery['sort']): Prisma.LeadOrderByWithRelationInput[] {
  switch (sort) {
    case 'oldest':
      return [{ createdAt: 'asc' }];
    case 'name':
      return [{ name: { sort: 'asc', nulls: 'last' } }, { createdAt: 'desc' }];
    case 'status':
      return [{ status: 'asc' }, { createdAt: 'desc' }];
    case 'followUp':
      return [{ followUpAt: { sort: 'asc', nulls: 'last' } }, { createdAt: 'desc' }];
    default:
      return [{ createdAt: 'desc' }];
  }
}

const LEAD_INCLUDE = {
  assignedTo: { select: { id: true, name: true } },
  emailLogs: {
    select: { kind: true, status: true, templateKey: true, acceptedAt: true, lastError: true, createdAt: true },
    orderBy: { createdAt: 'desc' as const },
    take: 6,
  },
} satisfies Prisma.LeadInclude;

type LeadWithRelations = Lead & {
  assignedTo: { id: string; name: string } | null;
  emailLogs: Array<{ kind: string; status: string; templateKey: string | null; acceptedAt: Date | null; lastError: string | null; createdAt: Date }>;
};

export interface SerializedLead {
  id: string;
  type: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  company: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  statusChangedAt: string | null;
  followUpAt: string | null;
  notes: string | null;
  assignedTo: { id: string; name: string } | null;
  payload: Record<string, unknown>;
  // Admin-only: email/CRM delivery bookkeeping is operational detail the
  // portal has no use for, so employees get null.
  delivery: {
    ghlSynced: boolean;
    internalEmail: string | null;
    autoReply: { status: string; templateKey: string | null; error: string | null } | null;
  } | null;
}

/**
 * API shape for one lead. Employees never receive the submitter's IP
 * address, user agent or the delivery bookkeeping; admins keep them for
 * abuse investigation and email troubleshooting.
 */
export function serializeLead(lead: LeadWithRelations, opts: { forEmployee: boolean }): SerializedLead {
  const raw = (lead.payload && typeof lead.payload === 'object' && !Array.isArray(lead.payload) ? lead.payload : {}) as Record<string, unknown>;
  const payload: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (opts.forEmployee && (k === 'client_ip_address' || k === 'client_user_agent' || k === 'fbp' || k === 'fbc' || k === 'event_id')) continue;
    payload[k] = v;
  }
  const internal = lead.emailLogs.find((e) => e.kind === 'INTERNAL');
  const auto = lead.emailLogs.find((e) => e.kind === 'AUTO_REPLY');
  return {
    id: lead.id,
    type: lead.type,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    company: leadCompany({ payload: raw }),
    status: lead.status,
    createdAt: lead.createdAt.toISOString(),
    updatedAt: lead.updatedAt.toISOString(),
    statusChangedAt: lead.statusChangedAt?.toISOString() ?? null,
    followUpAt: lead.followUpAt?.toISOString() ?? null,
    notes: lead.notes,
    assignedTo: lead.assignedTo,
    payload,
    delivery: opts.forEmployee
      ? null
      : {
          ghlSynced: lead.ghlSynced,
          // Legacy leads predate the outbox: fall back to the old boolean.
          internalEmail: internal?.status ?? (lead.emailSent ? 'ACCEPTED' : null),
          autoReply: auto ? { status: auto.status, templateKey: auto.templateKey, error: auto.lastError } : null,
        },
  };
}

export async function listLeads(query: LeadListQuery, scope: LeadScope, opts: { forEmployee: boolean }) {
  const now = new Date();
  const searchIds = query.q ? await searchLeadIds(query.q) : undefined;
  const where = buildLeadWhere(query, scope, now, searchIds);
  // Per-type counts ignore the type filter itself, so the filter chips
  // always show how many of each type match everything else.
  const countWhere = buildLeadWhere({ ...query, type: undefined }, scope, now, searchIds);
  const statusWhere = buildLeadWhere({ ...query, status: undefined }, scope, now, searchIds);

  const [rows, total, typeGroups, statusGroups] = await Promise.all([
    prisma.lead.findMany({
      where,
      orderBy: orderByFor(query.sort),
      skip: (query.page - 1) * query.pageSize,
      take: query.pageSize,
      include: LEAD_INCLUDE,
    }),
    prisma.lead.count({ where }),
    prisma.lead.groupBy({ by: ['type'], where: countWhere, _count: { _all: true } }),
    prisma.lead.groupBy({ by: ['status'], where: statusWhere, _count: { _all: true } }),
  ]);

  const typeCounts: Record<string, number> = {};
  for (const g of typeGroups) typeCounts[g.type] = g._count._all;
  const statusCounts: Record<string, number> = {};
  for (const g of statusGroups) statusCounts[g.status] = g._count._all;

  return {
    leads: rows.map((l) => serializeLead(l as LeadWithRelations, opts)),
    total,
    page: query.page,
    pageSize: query.pageSize,
    pageCount: Math.max(1, Math.ceil(total / query.pageSize)),
    typeCounts,
    statusCounts,
  };
}

export async function getLeadById(id: string) {
  return prisma.lead.findUnique({ where: { id }, include: LEAD_INCLUDE }) as Promise<LeadWithRelations | null>;
}

// ── Updates ─────────────────────────────────────────────────────────────

export const leadUpdateSchema = z.object({
  status: z.enum(LEAD_STATUS_IDS).optional(),
  followUpAt: z.string().datetime().nullable().optional(),
  notes: z.string().max(5000).nullable().optional(),
  assignedToId: z.string().trim().min(1).max(64).nullable().optional(),
});

export type LeadUpdateInput = z.infer<typeof leadUpdateSchema>;

export function toLeadUpdateData(input: LeadUpdateInput, current: { status: string }): Prisma.LeadUncheckedUpdateManyInput {
  const data: Prisma.LeadUncheckedUpdateManyInput = {};
  if (input.status !== undefined && input.status !== current.status) {
    data.status = input.status;
    data.statusChangedAt = new Date();
  }
  if (input.followUpAt !== undefined) data.followUpAt = input.followUpAt ? new Date(input.followUpAt) : null;
  if (input.notes !== undefined) data.notes = input.notes?.trim() ? input.notes.trim() : null;
  if (input.assignedToId !== undefined) data.assignedToId = input.assignedToId;
  return data;
}

/** Keys hidden from the "form fields" UI but kept for admins' technical view. */
export const TECHNICAL_KEYS = INTERNAL_PAYLOAD_KEYS;
