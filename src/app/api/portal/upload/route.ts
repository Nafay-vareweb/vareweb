import { NextRequest } from 'next/server';
import { processUpload } from '@/lib/server/imageUpload';

// Protected by src/proxy.ts (everything under /api/portal requires a valid
// employee session). Used for the employee's own profile avatar.
export async function POST(req: NextRequest) {
  return processUpload(req);
}
