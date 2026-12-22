// Site-wide brand images, hosted on Cloudinary (vareweb/brand/*) instead of
// /public. The URLs are versioned, so caches can keep them forever; to change
// an image, upload a new version and update its URL here.
const CDN = 'https://res.cloudinary.com/np6wf7ks/image/upload';

export const BRAND_IMAGES = {
  hoverLogo: `${CDN}/v1792710676/vareweb/brand/hover-logo.png`,
  hoverLogoDark: `${CDN}/v1792710676/vareweb/brand/hover-logo-dark.png`,
  /** Browser-tab and home-screen icons: small copies of hoverLogoDark (the original is 870×638, 231 KB). */
  favicon: `${CDN}/c_fit,w_64,h_64/f_png/v1792710676/vareweb/brand/hover-logo-dark.png`,
  appleIcon: `${CDN}/c_fit,w_180,h_180/f_png/v1792710676/vareweb/brand/hover-logo-dark.png`,
  /** 512×512 square logo (schema.org Organization logo). */
  logo: `${CDN}/v1792710677/vareweb/brand/logo.png`,
  /** 1200×630 default social share image. */
  ogImage: `${CDN}/v1792710679/vareweb/brand/Vareweb-logo.png`,
  notFound: `${CDN}/v1792710675/vareweb/brand/404-skelly.webp`,
  discountModal: `${CDN}/v1792710678/vareweb/brand/modal-discount.jpg`,
} as const;

// The old /public paths, redirected (next.config.ts) so emails already sent
// and social/search caches that still point at vareweb.com keep working.
export const LEGACY_IMAGE_PATHS: Record<string, string> = {
  '/hover-logo.png': BRAND_IMAGES.hoverLogo,
  '/hover-logo-dark.png': BRAND_IMAGES.hoverLogoDark,
  '/logo.png': BRAND_IMAGES.logo,
  '/Vareweb-logo.png': BRAND_IMAGES.ogImage,
  '/404-skelly.webp': BRAND_IMAGES.notFound,
  '/modal-discount.png': BRAND_IMAGES.discountModal,
};
