import { NextRequest, NextResponse } from 'next/server';
import { requireClient } from '@/lib/server/clientAccess';
import { streamFilesAsZip, getClientFilesForZip } from '@/lib/server/clientFilesZip';
import { withErrorHandling } from '@/lib/server/apiHandler';

export const GET = withErrorHandling(async (req: NextRequest) => {
  const { client, status, error } = await requireClient(req);
  if (!client) return NextResponse.json({ ok: false, error }, { status });

  const files = await getClientFilesForZip(client.id);
  if (files.length === 0) {
    return NextResponse.json({ ok: false, error: 'No files to download yet.' }, { status: 404 });
  }

  return new Response(streamFilesAsZip(files), {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="files.zip"`,
    },
  });
});
