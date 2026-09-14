'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Users,
  Inbox,
  LogOut,
  ExternalLink,
  Menu,
  X,
  IdCard,
  CalendarCheck,
  ClipboardList,
  Wallet,
  Megaphone,
  History,
  NotebookText,
  Building2,
  Activity,
  PartyPopper,
} from 'lucide-react';
import { toast } from 'sonner';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/blogs', label: 'Blog Posts', icon: FileText, exact: false },
  { href: '/admin/authors', label: 'Authors', icon: Users, exact: false },
  { href: '/admin/leads', label: 'Leads', icon: Inbox, exact: false },
  { href: '/admin/clients', label: 'Clients', icon: Building2, exact: false },
  { href: '/admin/client-activity', label: 'Client Activity', icon: Activity, exact: false },
  { href: '/admin/promo-banners', label: 'Promo Banners', icon: PartyPopper, exact: false },
  { href: '/admin/hr/employees', label: 'Employees', icon: IdCard, exact: false },
  { href: '/admin/hr/attendance', label: 'Attendance', icon: CalendarCheck, exact: false },
  { href: '/admin/hr/daily-reports', label: 'Daily Reports', icon: NotebookText, exact: false },
  { href: '/admin/hr/leave-requests', label: 'Leave Requests', icon: ClipboardList, exact: false },
  { href: '/admin/hr/salary', label: 'Payroll', icon: Wallet, exact: false },
  { href: '/admin/hr/announcements', label: 'Announcements', icon: Megaphone, exact: false },
  { href: '/admin/hr/activity', label: 'Activity', icon: History, exact: false },
];

const LEAD_TYPE_LABELS: Record<string, string> = {
  CONTACT: 'Contact form',
  APPOINTMENT: 'Appointment booking',
  NEWSLETTER: 'Newsletter signup',
  MOCKUP: 'Mockup request',
  CAREER: 'Career application',
};

interface LeadNotification {
  id: string;
  type: string;
  name: string | null;
  email: string | null;
}

// Polls for new form submissions so an admin browsing anywhere in the
// dashboard gets notified without needing the Leads tab open. The Leads page
// itself does its own (independent) polling to refresh its list — this only
// tracks which lead ids have already been surfaced, so it survives client-side
// navigation between admin pages for as long as this layout stays mounted.
const LEAD_POLL_MS = 20_000;

function useNewLeadNotifications(pathname: string) {
  const [unseenCount, setUnseenCount] = useState(0);
  const knownIds = useRef<Set<string> | null>(null); // null until the first poll seeds a baseline
  // Derived rather than synced via an effect: viewing the Leads page always
  // means zero unread, no matter what the last poll set unseenCount to.
  const visibleCount = pathname.startsWith('/admin/leads') ? 0 : unseenCount;

  useEffect(() => {
    let cancelled = false;

    const poll = async () => {
      try {
        const res = await fetch('/api/admin/leads');
        const data = await res.json();
        if (cancelled || !data.ok) return;
        const current: LeadNotification[] = data.leads;

        if (knownIds.current === null) {
          // First poll after the dashboard loads — establish the baseline
          // silently instead of notifying about the entire lead history.
          knownIds.current = new Set(current.map((l) => l.id));
          return;
        }

        const fresh = current.filter((l) => !knownIds.current!.has(l.id));
        if (fresh.length === 0) return;
        fresh.forEach((l) => knownIds.current!.add(l.id));

        if (fresh.length === 1) {
          const l = fresh[0];
          toast.success(LEAD_TYPE_LABELS[l.type] ?? 'New submission', {
            description: l.name || l.email || undefined,
          });
        } else {
          toast.success(`${fresh.length} new form submissions`);
        }

        // visibleCount derives back to 0 while on the Leads page regardless
        // of this update, so no need to branch on the current path here.
        setUnseenCount((c) => c + fresh.length);
      } catch {
        // Transient network hiccup — next poll retries.
      }
    };

    poll();
    const interval = setInterval(poll, LEAD_POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return visibleCount;
}

interface LeaveRequestNotification {
  id: string;
  status: string;
}

// Mirrors useNewLeadNotifications exactly, for the same reason: an admin
// browsing anywhere in the dashboard should see a pending-count badge
// without needing the Leave Requests tab open.
function useNewLeaveRequestNotifications(pathname: string) {
  const [unseenCount, setUnseenCount] = useState(0);
  const knownIds = useRef<Set<string> | null>(null);
  const visibleCount = pathname.startsWith('/admin/hr/leave-requests') ? 0 : unseenCount;

  useEffect(() => {
    let cancelled = false;

    const poll = async () => {
      try {
        const res = await fetch('/api/admin/hr/leave-requests?status=PENDING');
        const data = await res.json();
        if (cancelled || !data.ok) return;
        const current: LeaveRequestNotification[] = data.requests;

        if (knownIds.current === null) {
          knownIds.current = new Set(current.map((r) => r.id));
          return;
        }

        const fresh = current.filter((r) => !knownIds.current!.has(r.id));
        if (fresh.length === 0) return;
        fresh.forEach((r) => knownIds.current!.add(r.id));

        toast.success(fresh.length === 1 ? 'New leave request' : `${fresh.length} new leave requests`);
        setUnseenCount((c) => c + fresh.length);
      } catch {
        // Transient network hiccup — next poll retries.
      }
    };

    poll();
    const interval = setInterval(poll, LEAD_POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return visibleCount;
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const newLeadsCount = useNewLeadNotifications(pathname);
  const newLeaveRequestsCount = useNewLeaveRequestNotifications(pathname);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    // The server-side proxy already gates this route on every request, so
    // this call is a redundant safety net (e.g. a cookie that expired while
    // the tab was open) — it must never block the initial render on a DB
    // round-trip, or the dashboard appears to hang for however long that
    // request takes.
    fetch('/api/admin/auth/me')
      .then(async (res) => {
        if (!res.ok) {
          router.replace(`/admin/login?redirect=${encodeURIComponent(pathname)}`);
          return;
        }
        const data = await res.json();
        if (data.ok) {
          setEmail(data.user.email);
        } else {
          router.replace(`/admin/login?redirect=${encodeURIComponent(pathname)}`);
        }
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <div className="flex min-h-screen">
      {/* Mobile top bar — hamburger toggle for the slide-in sidebar below */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-40 h-14 border-b bg-background/95 backdrop-blur flex items-center justify-between px-4">
        <span className="text-base font-black">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>areweb
        </span>
        <button
          onClick={() => setMobileNavOpen((v) => !v)}
          aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
          className="p-2 -mr-2 text-muted-foreground hover:text-foreground"
        >
          {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {mobileNavOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/40"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 border-r bg-background flex flex-col transform transition-transform duration-200 lg:static lg:z-auto lg:w-60 lg:flex-shrink-0 lg:translate-x-0 ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-5 py-5 border-b">
          <span className="text-lg font-black">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>areweb
          </span>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">Admin</p>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV.map(({ href, label, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            const badgeCount =
              href === '/admin/leads' ? newLeadsCount : href === '/admin/hr/leave-requests' ? newLeaveRequestsCount : 0;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active ? 'bg-vare-purple text-white' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <Icon className="w-4 h-4" /> {label}
                {badgeCount > 0 && (
                  <span
                    className={`ml-auto px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                      active ? 'bg-white/20 text-white' : 'bg-vare-purple text-white'
                    }`}
                  >
                    {badgeCount > 99 ? '99+' : badgeCount}
                  </span>
                )}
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
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 pt-20 lg:pt-8">{children}</main>
    </div>
  );
}
