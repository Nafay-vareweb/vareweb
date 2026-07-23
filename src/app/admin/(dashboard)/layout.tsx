'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, FileText, Users, Inbox, LogOut, ExternalLink } from 'lucide-react';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/blogs', label: 'Blog Posts', icon: FileText, exact: false },
  { href: '/admin/authors', label: 'Authors', icon: Users, exact: false },
  { href: '/admin/leads', label: 'Leads', icon: Inbox, exact: false },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    fetch('/api/admin/auth/me')
      .then(async (res) => {
        if (!res.ok) {
          router.replace(`/admin/login?redirect=${encodeURIComponent(pathname)}`);
          return;
        }
        const data = await res.json();
        if (data.ok) {
          setEmail(data.user.email);
          setChecked(true);
        } else {
          router.replace(`/admin/login?redirect=${encodeURIComponent(pathname)}`);
        }
      })
      .catch(() => {
        router.replace(`/admin/login?redirect=${encodeURIComponent(pathname)}`);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Server-side proxy already gates this route; this is a client-side
  // safety net so the dashboard never flashes on screen for an
  // unauthenticated session (e.g. stale cached HTML, a misconfigured proxy).
  if (!checked) return null;

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-60 flex-shrink-0 border-r bg-background flex flex-col">
        <div className="px-5 py-5 border-b">
          <span className="text-lg font-black">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>areweb
          </span>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">Admin</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV.map(({ href, label, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active ? 'bg-vare-purple text-white' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <Icon className="w-4 h-4" /> {label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <ExternalLink className="w-4 h-4" /> View site
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
          {email && <p className="px-3 pt-1 text-[11px] text-muted-foreground truncate">{email}</p>}
        </div>
      </aside>
      <main className="flex-1 min-w-0 p-6 sm:p-8">{children}</main>
    </div>
  );
}
