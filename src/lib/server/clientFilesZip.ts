import { ZipArchive } from 'archiver';
import { PassThrough } from 'stream';
import { prisma } from '@/lib/prisma';

// Streams every ClientFile for a client (optionally scoped to one page) into
// a .zip on the fly — no temp disk writes, since serverless functions have
// no persistent filesystem across requests (same reasoning as
// src/lib/server/imageUpload.ts's Cloudinary-not-disk choice). Each file is
// fetched from its Cloudinary URL and piped straight into the archive.

interface ZipFileInput {
  fileName: string;
  fileUrl: string;
}

// Cloudinary public_ids already carry a random UUID (no natural collisions),
// but two different original filenames can still coincide (e.g. two
// "logo.png" uploads) — de-duplicate inside the zip so neither entry
// silently overwrites the other.
function uniqueName(used: Set<string>, name: string): string {
  if (!used.has(name)) {
    used.add(name);
    return name;
  }
  const dot = name.lastIndexOf('.');
  const base = dot > 0 ? name.slice(0, dot) : name;
  const ext = dot > 0 ? name.slice(dot) : '';
  let i = 2;
  let candidate = `${base} (${i})${ext}`;
  while (used.has(candidate)) {
    i += 1;
    candidate = `${base} (${i})${ext}`;
  }
  used.add(candidate);
  return candidate;
}

export function streamFilesAsZip(files: ZipFileInput[]): ReadableStream {
  const archive = new ZipArchive({ zlib: { level: 6 } });
  const passthrough = new PassThrough();
  archive.pipe(passthrough);

  const used = new Set<string>();

  (async () => {
    try {
      for (const file of files) {
        const res = await fetch(file.fileUrl);
        if (!res.ok || !res.body) {
          console.error('[clientFilesZip] could not fetch', file.fileUrl, res.status);
          continue;
        }
        const buffer = Buffer.from(await res.arrayBuffer());
        archive.append(buffer, { name: uniqueName(used, file.fileName) });
      }
      await archive.finalize();
    } catch (err) {
      console.error('[clientFilesZip] archive build failed', err);
      archive.abort();
    }
  })();

  // Node's PassThrough -> Web ReadableStream, so this works directly as a
  // Next.js Route Handler response body.
  return new ReadableStream({
    start(controller) {
      passthrough.on('data', (chunk) => controller.enqueue(chunk));
      passthrough.on('end', () => controller.close());
      passthrough.on('error', (err) => controller.error(err));
    },
    cancel() {
      passthrough.destroy();
    },
  });
}

export async function getClientFilesForZip(clientId: string, pageId?: string): Promise<ZipFileInput[]> {
  const files = await prisma.clientFile.findMany({
    where: { clientId, ...(pageId ? { pageId } : {}) },
    orderBy: { createdAt: 'asc' },
    select: { fileName: true, fileUrl: true },
  });
  return files;
}
