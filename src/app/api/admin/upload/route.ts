import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import sharp from 'sharp';
import { getUploadsDir } from '@/lib/server/uploadsDir';

// Protected by src/middleware.ts (everything under /api/admin requires a
// valid admin session). Shared by the block editor's image blocks, the
// featured-image picker, and author avatars — `kind` just controls the max
// dimension we resize down to.
//
// Written to a folder outside public/ (see getUploadsDir) and served back
// out by src/app/uploads/[...path]/route.ts — safe here because the
// Hostinger deployment runs a persistent Node process (not serverless), so
// the filesystem survives between requests and restarts.

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8MB

const MAX_WIDTH: Record<string, number> = {
  content: 1920,
  featured: 1920,
  avatar: 512,
};

export async function POST(req: NextRequest) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid upload request.' }, { status: 400 });
  }

  const file = form.get('file');
  const kind = typeof form.get('kind') === 'string' ? (form.get('kind') as string) : 'content';

  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: 'No file provided.' }, { status: 400 });
  }
  if (!file.type.startsWith('image/')) {
    return NextResponse.json({ ok: false, error: 'Only image files are allowed.' }, { status: 400 });
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ ok: false, error: 'Image is too large (8MB max).' }, { status: 400 });
  }

  const maxWidth = MAX_WIDTH[kind] ?? MAX_WIDTH.content;
  const inputBuffer = Buffer.from(await file.arrayBuffer());

  let output: Buffer;
  let width: number | undefined;
  let height: number | undefined;
  try {
    output = await sharp(inputBuffer)
      .rotate() // respect EXIF orientation before stripping metadata
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
    const meta = await sharp(output).metadata();
    width = meta.width;
    height = meta.height;
  } catch (err) {
    console.error('[upload] image processing failed', err);
    return NextResponse.json({ ok: false, error: 'Could not process this image.' }, { status: 400 });
  }

  const now = new Date();
  const year = String(now.getFullYear());
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const dir = path.join(getUploadsDir(), year, month);

  try {
    await mkdir(dir, { recursive: true });
    const filename = `${randomUUID()}.webp`;
    await writeFile(path.join(dir, filename), output);
    return NextResponse.json({ ok: true, url: `/uploads/${year}/${month}/${filename}`, width, height });
  } catch (err) {
    console.error('[upload] failed to write file', err);
    return NextResponse.json({ ok: false, error: 'Could not save the uploaded image.' }, { status: 500 });
  }
}
