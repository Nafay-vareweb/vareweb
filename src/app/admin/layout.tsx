import type { Metadata } from 'next';

// Every admin page/API route is gated by a session cookie, so none of it may
// ever be prerendered into a shared-cacheable artifact. Without this, Next
// statically builds `/admin`, `/admin/login`, etc. once at build time and
// serves that single HTML snapshot to everyone with `Cache-Control:
// s-maxage=31536000` — a year-long shared-cache lifetime that any CDN or
// reverse proxy in front of the app is free to reuse across different
// visitors/devices regardless of their cookie, i.e. it can hand out someone
// else's (or the build-time) authenticated dashboard shell to a brand new,
// never-logged-in visitor.
export const dynamic = 'force-dynamic';


export const metadata: Metadata = {
  title: { absolute: 'Admin | Vareweb' },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-muted/30 text-foreground">{children}</div>;
}
