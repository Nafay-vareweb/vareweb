import { NextRequest } from 'next/server';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson } from '@/lib/server/http';
import { getSetting, parseSettingPatch, updateSetting, SettingValidationError } from '@/lib/server/settings';
import { getAdminActor } from '@/lib/server/auditLog';

export const GET = withErrorHandling(async () => {
  return noStoreJson({ ok: true, settings: await getSetting('dashboard') });
});

export const PATCH = withErrorHandling(async (req: NextRequest) => {
  const parsed = parseSettingPatch('dashboard', await req.json().catch(() => null));
  if (!parsed.ok) return noStoreJson({ ok: false, error: parsed.error }, { status: 400 });
  const actor = await getAdminActor(req);
  try {
    const settings = await updateSetting('dashboard', parsed.patch, actor?.actorName);
    return noStoreJson({ ok: true, settings });
  } catch (err) {
    if (err instanceof SettingValidationError) return noStoreJson({ ok: false, error: err.message }, { status: 400 });
    throw err;
  }
});
