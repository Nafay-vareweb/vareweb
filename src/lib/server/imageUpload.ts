import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import sharp from 'sharp';
import type { UploadApiResponse } from 'cloudinary';
import { cloudinary } from '@/lib/cloudinary';

// Shared by both /api/admin/upload (blog/author images) and /api/portal/upload
// (employee avatars) — `kind` just controls the max dimension we resize down
// to. Neither caller's auth boundary is affected by sharing this: gating
// still happens per-route-prefix in src/proxy.ts.
//
// Uploaded straight to Cloudinary rather than local disk: serverless
// functions have no persistent filesystem across requests or deploys, so
// anything written to disk here would be gone before the next request could
// ever read it back.

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8MB

const MAX_WIDTH: Record<string, number> = {
  content: 1920,
  featured: 1920,
  avatar: 512,
};

// Shared by this file's processUpload (blog/author images) and
// src/lib/server/clientFiles.ts (client portal images/videos/documents) —
// the one place that wraps Cloudinary's upload_stream callback API in a Promise.
export function uploadBufferToCloudinary(
  buffer: Buffer,
  publicId: string,
  options: { resource_type: 'image' | 'video' | 'raw'; format?: string }
): Promise<UploadApiResponse> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { public_id: publicId, overwrite: false, ...options },
      (err, result) => {
        if (err || !result) return reject(err ?? new Error('Cloudinary upload failed'));
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

export async function processUpload(req: NextRequest): Promise<Response> {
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
  try {
    output = await sharp(inputBuffer)
      .rotate() // respect EXIF orientation before stripping metadata
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
  } catch (err) {
    console.error('[upload] image processing failed', err);
    return NextResponse.json({ ok: false, error: 'Could not process this image.' }, { status: 400 });
  }

  const now = new Date();
  const year = String(now.getFullYear());
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const publicId = `vareweb/${kind}/${year}/${month}/${randomUUID()}`;

  try {
    const result = await uploadBufferToCloudinary(output, publicId, { resource_type: 'image', format: 'webp' });
    return NextResponse.json({ ok: true, url: result.secure_url, width: result.width, height: result.height });
  } catch (err) {
    console.error('[upload] Cloudinary upload failed', err);
    return NextResponse.json({ ok: false, error: 'Could not save the uploaded image.' }, { status: 500 });
  }
}
