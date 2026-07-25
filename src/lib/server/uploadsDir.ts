import path from 'path';

// Deliberately outside `public/` — Next's build copies/traces everything
// under public/ into .next/standalone, which breaks (ENOENT/ENOTDIR) on a
// symlink or on files that move between deploys. Keeping storage outside
// the project's build tree means the build never touches it at all.
export function getUploadsDir(): string {
  return process.env.UPLOADS_STORAGE_DIR || path.join(process.cwd(), 'uploads-storage');
}
