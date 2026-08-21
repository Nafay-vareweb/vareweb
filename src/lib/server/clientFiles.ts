import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import sharp from 'sharp';
import { prisma } from '@/lib/prisma';
import { uploadBufferToCloudinary } from '@/lib/server/imageUpload';
import { logClientActivity } from '@/lib/server/clientActivity';

// Client portal file exchange (brand assets/content from the client,
// deliverables back from the team) needs more than the images-only pipeline
// in imageUpload.ts — documents and videos too. Images still get the same
// sharp resize+webp treatment; video/other go to Cloudinary unprocessed
// under a different resource_type, since sharp can't touch them.
const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8MB, matches imageUpload.ts
const MAX_VIDEO_BYTES = 100 * 1024 * 1024; // 100MB
const MAX_DOCUMENT_BYTES = 25 * 1024 * 1024; // 25MB
const MAX_IMAGE_WIDTH = 1920;

export type FileKind = 'IMAGE' | 'VIDEO' | 'DOCUMENT' | 'OTHER';

function kindForMime(mime: string): FileKind {
  if (mime.startsWith('image/')) return 'IMAGE';
  if (mime.startsWith('video/')) return 'VIDEO';
  if (
    mime === 'application/pdf' ||
    mime.startsWith('application/msword') ||
    mime.startsWith('application/vnd.') ||
    mime === 'text/plain' ||
    mime === 'text/csv' ||
    mime === 'application/zip'
  ) {
    return 'DOCUMENT';
  }
  return 'OTHER';
}

interface UploadedFile {
  url: string;
  fileName: string;
  fileKind: FileKind;
  fileSize: number;
}

async function uploadOne(file: File, clientId: string): Promise<UploadedFile> {
  const kind = kindForMime(file.type);
  const now = new Date();
  const datedPath = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}`;
  const publicId = `vareweb/clients/${clientId}/${datedPath}/${randomUUID()}`;

  if (kind === 'IMAGE') {
    if (file.size > MAX_IMAGE_BYTES) throw new Error(`"${file.name}" is too large (8MB max for images).`);
    const inputBuffer = Buffer.from(await file.arrayBuffer());
    const output = await sharp(inputBuffer)
      .rotate()
      .resize({ width: MAX_IMAGE_WIDTH, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
    const result = await uploadBufferToCloudinary(output, publicId, { resource_type: 'image', format: 'webp' });
    return { url: result.secure_url, fileName: file.name, fileKind: kind, fileSize: output.byteLength };
  }

  if (kind === 'VIDEO') {
    if (file.size > MAX_VIDEO_BYTES) throw new Error(`"${file.name}" is too large (100MB max for videos).`);
    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await uploadBufferToCloudinary(buffer, publicId, { resource_type: 'video' });
    return { url: result.secure_url, fileName: file.name, fileKind: kind, fileSize: file.size };
  }

  // DOCUMENT / OTHER — stored as-is, no processing possible.
  if (file.size > MAX_DOCUMENT_BYTES) throw new Error(`"${file.name}" is too large (25MB max for documents).`);
  const buffer = Buffer.from(await file.arrayBuffer());
  const result = await uploadBufferToCloudinary(buffer, publicId, { resource_type: 'raw' });
  return { url: result.secure_url, fileName: file.name, fileKind: kind, fileSize: file.size };
}

interface ProcessClientUploadInput {
  clientId: string;
  uploadedByType: 'CLIENT' | 'ADMIN' | 'EMPLOYEE';
  uploadedById: string;
  uploadedByName: string;
}

// Shared by /api/client-portal/files, /api/admin/clients/[id]/files, and
// /api/portal/clients/[id]/files — the only difference between those three
// callers is who's allowed to call them (enforced by each route's own
// session/role check before this runs) and the uploadedByType they pass in.
export async function processClientUpload(req: NextRequest, input: ProcessClientUploadInput): Promise<Response> {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid upload request.' }, { status: 400 });
  }

  const file = form.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: 'No file provided.' }, { status: 400 });
  }

  // Optional — ties this upload to a specific ClientPage (general, unsectioned)
  // or a specific ClientPageSection (a section's image/video). Both verified
  // against clientId so a caller can't attach a file to another client's
  // page/section by guessing its id.
  const rawPageId = form.get('pageId');
  let pageId: string | undefined;
  if (typeof rawPageId === 'string' && rawPageId.length > 0) {
    const page = await prisma.clientPage.findUnique({ where: { id: rawPageId }, select: { clientId: true } });
    if (!page || page.clientId !== input.clientId) {
      return NextResponse.json({ ok: false, error: 'Page not found.' }, { status: 404 });
    }
    pageId = rawPageId;
  }

  const rawSectionId = form.get('sectionId');
  let sectionId: string | undefined;
  if (typeof rawSectionId === 'string' && rawSectionId.length > 0) {
    const section = await prisma.clientPageSection.findUnique({
      where: { id: rawSectionId },
      select: { page: { select: { clientId: true } } },
    });
    if (!section || section.page.clientId !== input.clientId) {
      return NextResponse.json({ ok: false, error: 'Section not found.' }, { status: 404 });
    }
    sectionId = rawSectionId;
  }

  let uploaded: UploadedFile;
  try {
    uploaded = await uploadOne(file, input.clientId);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not upload this file.';
    console.error('[client-files] upload failed', err);
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }

  const record = await prisma.clientFile.create({
    data: {
      clientId: input.clientId,
      pageId,
      sectionId,
      uploadedByType: input.uploadedByType,
      uploadedById: input.uploadedById,
      uploadedByName: input.uploadedByName,
      fileName: uploaded.fileName,
      fileUrl: uploaded.url,
      fileKind: uploaded.fileKind,
      fileSize: uploaded.fileSize,
    },
  });

  // Admin's own uploads aren't logged — they already see everything they do
  // directly. This is specifically so Admin has visibility into CLIENT/
  // EMPLOYEE uploads they didn't perform themselves.
  if (input.uploadedByType !== 'ADMIN') {
    await logClientActivity({
      clientId: input.clientId,
      actorType: input.uploadedByType,
      actorId: input.uploadedById,
      actorName: input.uploadedByName,
      action: 'file.uploaded',
      detail: uploaded.fileName,
    });
  }

  return NextResponse.json({ ok: true, file: record }, { status: 201 });
}
