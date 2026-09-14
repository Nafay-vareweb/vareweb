'use client';

import PromoBannerManager from '@/components/admin/PromoBannerManager';

export default function PortalPromoBannersPage() {
  return <PromoBannerManager apiBase="/api/portal/promo-banners" />;
}
