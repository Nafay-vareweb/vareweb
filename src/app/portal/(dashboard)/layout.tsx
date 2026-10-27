'use client';

import { useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  CalendarCheck,
  ClipboardList,
  User,
  Wallet,
  Inbox,
  FileText,
  Megaphone,
  NotebookText,
  Building2,
  PartyPopper,
  MailCheck,
  Mail,
} from 'lucide-react';
import { ConsoleShell, type ConsoleNavItem, type ConsoleNavSection } from '@/components/console/ConsoleShell';
import { NotificationCenter } from '@/components/console/NotificationCenter';
import { useEmployeeNotifications } from '@/hooks/useEmployeeNotifications';
import { allowedLeadTypesForRoles, hasAnyRole, BLOGS_ROLES, CLIENTS_ROLES, EMAIL_TEMPLATE_ROLES, PROMO_BANNER_ROLES, NEWSLETTER_ROLES } from '@/lib/roles';

interface EmployeeSummary {
  name: string;
  email: string;
  designation: string | null;
  department: string | null;
  profileImage: string | null;
  roles: string[];
}

export default function PortalDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [employee, setEmployee] = useState<EmployeeSummary | null>(null);
  const notifications = useEmployeeNotifications();

  useEffect(() => {
    // The proxy gates every request; this catches a cookie that expired
    // while the tab was open. Roles are re-read on every portal load so an
    // admin role change shows up on the next navigation, not a stale nav.
    fetch('/api/portal/auth/me', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) {
          router.replace(`/portal/login?redirect=${encodeURIComponent(pathname)}`);
          return;
        }
        const data = await res.json();
        if (data.ok) {
          setEmployee({
            name: data.employee.name,
            email: data.employee.email,
            designation: data.employee.designation,
            department: data.employee.department,
            profileImage: data.employee.profileImage,
            roles: Array.isArray(data.employee.roles) ? data.employee.roles : [],
          });
        } else {
          router.replace(`/portal/login?redirect=${encodeURIComponent(pathname)}`);
        }
      })
      .catch(() => {});
  }, []);

  // Keyed on the roles' contents (a fresh array arrives with every fetch).
  const rolesKey = (employee?.roles ?? []).join(',');
  const nav = useMemo<ConsoleNavSection[]>(() => {
    const roles = rolesKey ? rolesKey.split(',') : [];
    const work: ConsoleNavItem[] = [];
    if (allowedLeadTypesForRoles(roles).length > 0) work.push({ href: '/portal/leads', label: 'Leads', icon: Inbox });
    if (hasAnyRole(roles, CLIENTS_ROLES)) work.push({ href: '/portal/clients', label: 'Clients', icon: Building2 });
    if (hasAnyRole(roles, BLOGS_ROLES)) work.push({ href: '/portal/blogs', label: 'Blog Posts', icon: FileText });
    if (hasAnyRole(roles, PROMO_BANNER_ROLES)) work.push({ href: '/portal/promo-banners', label: 'Promo Banners', icon: PartyPopper });
    if (hasAnyRole(roles, EMAIL_TEMPLATE_ROLES)) work.push({ href: '/portal/email-templates', label: 'Automated Emails', icon: MailCheck });
    if (hasAnyRole(roles, NEWSLETTER_ROLES)) work.push({ href: '/portal/newsletter', label: 'Newsletter', icon: Mail });
    work.push({ href: '/portal/daily-report', label: 'Daily Report', icon: NotebookText });

    return [
      { items: [{ href: '/portal', label: 'Dashboard', icon: LayoutDashboard, exact: true }] },
      { label: 'My work', items: work },
      {
        label: 'Time & pay',
        items: [
          { href: '/portal/attendance', label: 'Attendance', icon: CalendarCheck },
          { href: '/portal/leave', label: 'Leave', icon: ClipboardList },
          { href: '/portal/payslips', label: 'Payslips', icon: Wallet },
        ],
      },
      {
        label: 'Company',
        items: [
          { href: '/portal/announcements', label: 'Announcements', icon: Megaphone },
          { href: '/portal/profile', label: 'Profile', icon: User },
        ],
      },
    ];
  }, [rolesKey]);

  const handleLogout = async () => {
    await fetch('/api/portal/auth/logout', { method: 'POST' }).catch(() => {});
    router.push('/portal/login');
  };

  return (
    <ConsoleShell
      productLabel="Employee Portal"
      homeHref="/portal"
      nav={nav}
      user={{
        name: employee?.name ?? null,
        email: employee?.email ?? null,
        subtitle: employee?.designation || employee?.department || null,
        avatarUrl: employee?.profileImage ?? null,
      }}
      accountHref="/portal/profile"
      onLogout={handleLogout}
      notificationSlot={
        <NotificationCenter
          items={notifications.items.map((n) => ({
            id: n.id,
            title: n.title,
            body: n.body,
            href: n.link || '/portal',
            createdAt: n.createdAt,
            isRead: n.isRead,
          }))}
          unreadCount={notifications.unreadCount}
          status={notifications.status}
          onItemOpen={(n) => {
            if (!n.isRead) void notifications.setRead(n.id, true);
          }}
          onToggleRead={(n) => void notifications.setRead(n.id, !n.isRead)}
          onDelete={(n) => void notifications.remove(n.id)}
          onMarkAllRead={() => void notifications.markAllRead()}
          onClearAll={() => void notifications.clearAll()}
          onRetry={notifications.reload}
        />
      }
    >
      {children}
    </ConsoleShell>
  );
}
