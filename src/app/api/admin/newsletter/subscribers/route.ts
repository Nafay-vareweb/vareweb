import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { listSubscribers } from '@/lib/server/newsletter/handlers';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const url = new URL(req.url);
  const result = await listSubscribers({
    page: Number(url.searchParams.get('page') ?? '1'),
    pageSize: Number(url.searchParams.get('pageSize') ?? '25'),
    status: url.searchParams.get('status') ?? undefined,
    search: url.searchParams.get('search') ?? undefined,
  });
  return noStoreJson({ ok: true, ...result });
});
