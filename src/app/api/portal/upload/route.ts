import { NextRequest, NextResponse } from 'next/server';
import { processUpload } from '@/lib/server/imageUpload';
import { requireActiveEmployeeSession } from '@/lib/server/employeeAccess';

// Used for the employee's own profile avatar. src/proxy.ts checks the
// session cookie; this also re-checks the account so a terminated
// employee's still-valid cookie can't keep uploading.
export async function POST(req: NextRequest) {
  const session = await requireActiveEmployeeSession(req);
  if (!session) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  return processUpload(req);
}
