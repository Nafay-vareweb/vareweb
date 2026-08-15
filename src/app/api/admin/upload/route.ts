import { NextRequest } from 'next/server';
import { processUpload } from '@/lib/server/imageUpload';

// Protected by src/proxy.ts (everything under /api/admin requires a valid
// admin session). Shared by the block editor's image blocks, the
// featured-image picker, and author avatars.
export async function POST(req: NextRequest) {
  return processUpload(req);
}
