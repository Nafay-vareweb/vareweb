import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { listSteps } from '@/lib/server/newsletter/handlers';

export const GET = withErrorHandling(async () => {
  return noStoreJson({ ok: true, steps: await listSteps() });
});
