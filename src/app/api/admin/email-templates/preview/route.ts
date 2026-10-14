import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { previewTemplate } from '@/lib/server/email/templateHandlers';

// Renders an (unsaved) template with sample data, exactly as it would be
// sent, plus any validation problems — powers the editor's live preview.
export const POST = withErrorHandling(async (req: NextRequest) => {
  const result = await previewTemplate(await req.json().catch(() => null));
  if (!result.ok) return noStoreJson({ ok: false, error: result.error }, { status: result.status });
  return noStoreJson({ ok: true, ...result.data });
});
