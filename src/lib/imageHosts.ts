// Hosts the Next.js image optimizer may fetch from (next.config.ts
// images.remotePatterns). Keeping this list tight stops the optimizer being
// used as an open image proxy. Images from any other host still display —
// components pass `unoptimized` for them (see optimizableImage below).
export const OPTIMIZED_IMAGE_HOSTS = ['res.cloudinary.com', 'images.unsplash.com', 'vareweb.com', 'www.vareweb.com'] as const;

/** True when next/image may optimize `src` (local path or an allowlisted https host). */
export function optimizableImage(src: string): boolean {
  if (src.startsWith('/') && !src.startsWith('//')) return true;
  try {
    const url = new URL(src);
    return url.protocol === 'https:' && (OPTIMIZED_IMAGE_HOSTS as readonly string[]).includes(url.hostname.toLowerCase());
  } catch {
    return false;
  }
}
