'use client';

import PromoBannerManager from '@/components/admin/PromoBannerManager';

export default function AdminPromoBannersPage() {
  return <PromoBannerManager apiBase="/api/admin/promo-banners" />;
}
