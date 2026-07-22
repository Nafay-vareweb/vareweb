import { NextRequest, NextResponse } from 'next/server';
import { stat, readFile } from 'fs/promises';
import path from 'path';
import { getUploadsDir } from '@/lib/server/uploadsDir';

// Serves files written by /api/admin/upload. Storage lives outside public/
// on purpose (see getUploadsDir) so it's never part of the build's file
// tree — this route is what makes /uploads/... URLs work instead of
// Next's static public/ handling.

const CONTENT_TYPES: Record<string, string> = {
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
};

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await params;

  const isValidSegment = (seg: string) => /^[\w.-]+$/.test(seg) && seg !== '.' && seg !== '..';
  if (segments.length === 0 || segments.some((seg) => !isValidSegment(seg))) {
    return NextResponse.json({ error: 'Invalid path.' }, { status: 400 });
  }

  const filePath = path.join(getUploadsDir(), ...segments);

  try {
    const info = await stat(filePath);
    if (!info.isFile()) throw new Error('not a file');
    const buffer = await readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        'Content-Type': CONTENT_TYPES[ext] || 'application/octet-stream',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Cross-Origin-Resource-Policy': 'cross-origin',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  }
}
