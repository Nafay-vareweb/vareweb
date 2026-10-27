'use client';

import { useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Users,
  Inbox,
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
  MailCheck,
  Mail,
} from 'lucide-react';
import { ConsoleShell, type ConsoleNavSection } from '@/components/console/ConsoleShell';
import { NotificationCenter } from '@/components/console/NotificationCenter';
import { useAdminNotifications } from '@/hooks/useAdminNotifications';

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ name: string | null; email: string | null }>({ name: null, email: null });
  const notifications = useAdminNotifications();

  useEffect(() => {
    // The server-side proxy already gates every admin request; this is the
    // safety net for a session that expires while the tab stays open. It
    // must never block the first render on a DB round-trip.
    fetch('/api/admin/auth/me', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) {
          router.replace(`/admin/login?redirect=${encodeURIComponent(pathname)}`);
          return;
        }
        const data = await res.json();
        if (data.ok) setUser({ name: data.user.name, email: data.user.email });
        else router.replace(`/admin/login?redirect=${encodeURIComponent(pathname)}`);
      })
      .catch(() => {});
  }, []);

  const nav = useMemo<ConsoleNavSection[]>(
    () => [
      { items: [{ href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true }] },
      {
        label: 'Sales & marketing',
        items: [
          { href: '/admin/leads', label: 'Leads', icon: Inbox, badge: notifications.counts.newLeads },
          { href: '/admin/clients', label: 'Clients', icon: Building2 },
          { href: '/admin/client-activity', label: 'Client Activity', icon: Activity },
          { href: '/admin/promo-banners', label: 'Promo Banners', icon: PartyPopper },
          { href: '/admin/email-templates', label: 'Automated Emails', icon: MailCheck },
          { href: '/admin/newsletter', label: 'Newsletter', icon: Mail },
        ],
      },
      {
        label: 'Content',
        items: [
          { href: '/admin/blogs', label: 'Blog Posts', icon: FileText },
          { href: '/admin/authors', label: 'Authors', icon: Users },
        ],
      },
      {
        label: 'People',
        items: [
          { href: '/admin/hr/employees', label: 'Employees', icon: IdCard },
          { href: '/admin/hr/attendance', label: 'Attendance', icon: CalendarCheck },
          { href: '/admin/hr/daily-reports', label: 'Daily Reports', icon: NotebookText },
          { href: '/admin/hr/leave-requests', label: 'Leave Requests', icon: ClipboardList, badge: notifications.counts.pendingLeaves },
          { href: '/admin/hr/salary', label: 'Payroll', icon: Wallet },
          { href: '/admin/hr/announcements', label: 'Announcements', icon: Megaphone },
          { href: '/admin/hr/activity', label: 'Activity Log', icon: History },
        ],
      },
    ],
    [notifications.counts.newLeads, notifications.counts.pendingLeaves]
  );

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' }).catch(() => {});
    router.push('/admin/login');
  };

  return (
    <ConsoleShell
      productLabel="Admin"
      homeHref="/admin"
      nav={nav}
      user={{ ...user, subtitle: 'Administrator' }}
      accountHref="/admin/account"
      onLogout={handleLogout}
      showSiteLink
      notificationSlot={
        <NotificationCenter
          items={notifications.items}
          unreadCount={notifications.unreadCount}
          status={notifications.status}
          emptyText="Nothing needs your attention right now."
          onMarkAllRead={notifications.markAllRead}
          onRetry={notifications.reload}
        />
      }
    >
      {children}
    </ConsoleShell>
  );
}
