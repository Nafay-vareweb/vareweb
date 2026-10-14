import type { Metadata } from 'next';

// Every portal page/API route is gated by a session cookie, so none of it may
// ever be prerendered into a shared-cacheable artifact. Without this, Next
// statically builds `/portal`, `/portal/login`, etc. once at build time and
// serves that single HTML snapshot to everyone with a year-long shared-cache
// lifetime — see src/app/admin/layout.tsx for the identical reasoning.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'Employee Portal | Vareweb' },
  robots: { index: false, follow: false },
};

export default function PortalRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-muted/30 text-foreground">{children}</div>;
}
