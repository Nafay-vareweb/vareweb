import type { Metadata } from 'next';

// Every client-portal page/API route is gated by a session cookie, so none
// of it may ever be prerendered into a shared-cacheable artifact — see
// src/app/admin/layout.tsx / src/app/portal/layout.tsx for the identical
// reasoning (this file was the one dashboard missing this fix).
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'Client Portal | Vareweb' },
  robots: { index: false, follow: false },
};

export default function ClientPortalRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">{children}</div>;
}
