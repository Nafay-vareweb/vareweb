'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, CalendarCheck, ClipboardList, User, LogOut, Wallet, Inbox, FileText } from 'lucide-react';
import { hasAnyRole, LEADS_ROLES, BLOGS_ROLES } from '@/lib/roles';

const BASE_NAV = [
  { href: '/portal', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/portal/attendance', label: 'Attendance', icon: CalendarCheck, exact: false },
  { href: '/portal/leave', label: 'Leave', icon: ClipboardList, exact: false },
  { href: '/portal/payslips', label: 'Payslips', icon: Wallet, exact: false },
  { href: '/portal/profile', label: 'Profile', icon: User, exact: false },
];

export default function PortalDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [name, setName] = useState<string | null>(null);
  const [roles, setRoles] = useState<string[]>([]);

  useEffect(() => {
    // The server-side proxy already gates this route on every request, so
    // this call is a redundant safety net (e.g. a cookie that expired while
    // the tab was open) — matches src/app/admin/(dashboard)/layout.tsx.
    fetch('/api/portal/auth/me')
      .then(async (res) => {
        if (!res.ok) {
          router.replace(`/portal/login?redirect=${encodeURIComponent(pathname)}`);
          return;
        }
        const data = await res.json();
        if (data.ok) {
          setName(data.employee.name);
          setRoles(Array.isArray(data.employee.roles) ? data.employee.roles : []);
        } else {
          router.replace(`/portal/login?redirect=${encodeURIComponent(pathname)}`);
        }
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Leads/Blogs only appear for employees with the relevant role — re-fetched
  // fresh on every portal load via /api/portal/auth/me, so an admin role
  // change is reflected the next time the employee navigates, not stale.
  const NAV = useMemo(() => {
    const nav = [...BASE_NAV];
    if (hasAnyRole(roles, BLOGS_ROLES)) {
      nav.splice(1, 0, { href: '/portal/blogs', label: 'Blog Posts', icon: FileText, exact: false });
    }
    if (hasAnyRole(roles, LEADS_ROLES)) {
      nav.splice(1, 0, { href: '/portal/leads', label: 'Leads', icon: Inbox, exact: false });
    }
    return nav;
  }, [roles]);

  const handleLogout = async () => {
    await fetch('/api/portal/auth/logout', { method: 'POST' });
    router.push('/portal/login');
  };

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-60 flex-shrink-0 border-r bg-background flex-col">
        <div className="px-5 py-5 border-b">
          <span className="text-lg font-black">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>areweb
          </span>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">Employee Portal</p>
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
          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
          {name && <p className="px-3 pt-1 text-[11px] text-muted-foreground truncate">{name}</p>}
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="md:hidden fixed top-0 inset-x-0 z-40 h-14 border-b bg-background/95 backdrop-blur flex items-center justify-between px-4">
        <span className="text-base font-black">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>areweb
        </span>
        <button
          onClick={handleLogout}
          aria-label="Logout"
          className="p-2 -mr-2 text-muted-foreground hover:text-foreground"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </header>

      <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-8 pt-20 pb-24 md:pt-8 md:pb-8">{children}</main>

      {/* Mobile bottom tab bar — this is inherently a "check in from your
          phone" app, so the primary nav on small screens is a thumb-reach
          tab bar rather than a shrunk-down desktop sidebar. */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t bg-background flex overflow-x-auto">
        {NAV.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 min-w-[64px] flex flex-col items-center gap-0.5 px-2 py-2 text-[11px] font-medium ${
                active ? 'text-vare-purple' : 'text-muted-foreground'
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
