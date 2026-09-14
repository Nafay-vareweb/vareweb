'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  CalendarCheck,
  ClipboardList,
  User,
  LogOut,
  Wallet,
  Inbox,
  FileText,
  Megaphone,
  Menu,
  X,
  Bell,
  NotebookText,
  Building2,
  PartyPopper,
} from 'lucide-react';
import { hasAnyRole, LEADS_ROLES, BLOGS_ROLES, CLIENTS_ROLES, PROMO_BANNER_ROLES } from '@/lib/roles';

const BASE_NAV = [
  { href: '/portal', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/portal/attendance', label: 'Attendance', icon: CalendarCheck, exact: false },
  { href: '/portal/leave', label: 'Leave', icon: ClipboardList, exact: false },
  { href: '/portal/daily-report', label: 'Daily Report', icon: NotebookText, exact: false },
  { href: '/portal/announcements', label: 'Announcements', icon: Megaphone, exact: false },
  { href: '/portal/payslips', label: 'Payslips', icon: Wallet, exact: false },
  { href: '/portal/profile', label: 'Profile', icon: User, exact: false },
];

interface Notification {
  id: string;
  type: string;
  title: string;
  body: string;
  link: string | null;
  isRead: boolean;
  createdAt: string;
}

const NOTIF_POLL_MS = 20_000;

function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch('/api/portal/notifications');
        const data = await res.json();
        if (!cancelled && data.ok) setNotifications(data.notifications);
      } catch {
        // retry on next poll tick
      }
    };
    load();
    const interval = setInterval(load, NOTIF_POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAllRead = async () => {
    if (unreadCount === 0) return;
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    await fetch('/api/portal/notifications/read-all', { method: 'POST' });
  };

  return { notifications, unreadCount, markAllRead };
}

function NotificationBell({
  notifications,
  unreadCount,
  markAllRead,
  align = 'right',
}: {
  notifications: Notification[];
  unreadCount: number;
  markAllRead: () => void;
  // The desktop sidebar (w-60 = 240px) puts the bell near the RIGHT edge of
  // a column narrower than the w-80 panel — right-aligning the panel there
  // (right-0) pushes its left edge off past the browser's left edge
  // entirely. 'left' anchors the panel's left edge to the bell instead, so
  // it opens rightward into the (wide) main content area and stays on
  // screen. The mobile header spans the full viewport, so 'right' is
  // correct there — the bell sits near the screen's own right edge.
  align?: 'left' | 'right';
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => {
          const next = !open;
          setOpen(next);
          if (next) markAllRead();
        }}
        aria-label="Notifications"
        className="relative p-2 -m-2 text-muted-foreground hover:text-foreground"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-vare-pink" />
        )}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div
            className={`absolute ${align === 'left' ? 'left-0' : 'right-0'} top-full mt-2 w-80 max-w-[85vw] rounded-xl border bg-background shadow-xl z-50 max-h-96 overflow-y-auto`}
          >
            <div className="px-4 py-3 border-b">
              <p className="text-sm font-semibold">Notifications</p>
            </div>
            {notifications.length === 0 ? (
              <p className="px-4 py-8 text-sm text-muted-foreground text-center">You&apos;re all caught up.</p>
            ) : (
              <div className="divide-y">
                {notifications.map((n) => (
                  <Link
                    key={n.id}
                    href={n.link || '/portal'}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 hover:bg-muted/50 transition-colors"
                  >
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{n.body}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function PortalDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [name, setName] = useState<string | null>(null);
  const [roles, setRoles] = useState<string[]>([]);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { notifications, unreadCount, markAllRead } = useNotifications();

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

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
    if (hasAnyRole(roles, CLIENTS_ROLES)) {
      nav.splice(1, 0, { href: '/portal/clients', label: 'Clients', icon: Building2, exact: false });
    }
    if (hasAnyRole(roles, PROMO_BANNER_ROLES)) {
      nav.splice(1, 0, { href: '/portal/promo-banners', label: 'Promo Banners', icon: PartyPopper, exact: false });
    }
    return nav;
  }, [roles]);

  const handleLogout = async () => {
    await fetch('/api/portal/auth/logout', { method: 'POST' });
    router.push('/portal/login');
  };

  return (
    <div className="flex min-h-screen">
      {/* Mobile top bar — hamburger toggle for the slide-in nav below. A
          bottom tab bar can't scale past ~5 items on a phone width (this is
          exactly what was clipping "Profile" before); a vertical drawer has
          no such ceiling, matching src/app/admin/(dashboard)/layout.tsx. */}
      <header className="md:hidden fixed top-0 inset-x-0 z-40 h-14 border-b bg-background/95 backdrop-blur flex items-center justify-between px-4">
        <button
          onClick={() => setMobileNavOpen((v) => !v)}
          aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
          className="p-2 -ml-2 text-muted-foreground hover:text-foreground"
        >
          {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <span className="text-base font-black">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>areweb
        </span>
        <NotificationBell notifications={notifications} unreadCount={unreadCount} markAllRead={markAllRead} />
      </header>

      {mobileNavOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/40"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar — fixed slide-in panel on mobile, static on desktop */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 border-r bg-background flex flex-col transform transition-transform duration-200 md:static md:z-auto md:w-60 md:flex-shrink-0 md:translate-x-0 ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-5 py-5 border-b flex items-center justify-between">
          <div>
            <span className="text-lg font-black">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>areweb
            </span>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">Employee Portal</p>
          </div>
          <div className="hidden md:block">
            <NotificationBell notifications={notifications} unreadCount={unreadCount} markAllRead={markAllRead} align="left" />
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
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

      <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-8 pt-20 md:pt-8">{children}</main>
    </div>
  );
}
