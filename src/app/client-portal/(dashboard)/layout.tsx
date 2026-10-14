'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, FileStack, FileQuestion, Settings2, KeyRound, History, FolderOpen, LogOut, Menu, X } from 'lucide-react';
import { AccessibleModeProvider } from '@/components/AccessibleModeContext';

// This entire portal is built for clients aged 60-70: solid black text
// (never muted gray), thick black borders, big icons, big touch targets —
// applied directly here (and throughout every client-portal page) since
// this layout only ever renders in that one context, unlike the shared
// components (ClientProjectForm etc.) which are also used in the compact
// admin/employee views.
const NAV = [
  { href: '/client-portal', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/client-portal/pages', label: 'Pages', icon: FileStack, exact: false },
  { href: '/client-portal/website-form', label: 'Website Form', icon: FileQuestion, exact: false },
  { href: '/client-portal/project-details', label: 'Project Details', icon: Settings2, exact: false },
  { href: '/client-portal/credentials', label: 'Access & Logins', icon: KeyRound, exact: false },
  { href: '/client-portal/updates', label: 'Updates', icon: History, exact: false },
  { href: '/client-portal/files', label: 'Extra Files', icon: FolderOpen, exact: false },
];

export default function ClientPortalDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [name, setName] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [navPath, setNavPath] = useState(pathname);

  // Close the mobile menu after navigating (adjusting state during render
  // rather than in an effect avoids an extra render pass).
  if (navPath !== pathname) {
    setNavPath(pathname);
    setMobileNavOpen(false);
  }

  useEffect(() => {
    // The server-side proxy already gates this route on every request, so
    // this call is a redundant safety net (e.g. a cookie that expired while
    // the tab was open) — matches src/app/portal/(dashboard)/layout.tsx.
    fetch('/api/client-portal/auth/me')
      .then(async (res) => {
        if (!res.ok) {
          router.replace(`/client-portal/login?redirect=${encodeURIComponent(pathname)}`);
          return;
        }
        const data = await res.json();
        if (data.ok) {
          setName(data.client.name);
        } else {
          router.replace(`/client-portal/login?redirect=${encodeURIComponent(pathname)}`);
        }
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await fetch('/api/client-portal/auth/logout', { method: 'POST' });
    router.push('/client-portal/login');
  };

  return (
    <div className="flex min-h-screen bg-white dark:bg-black text-black dark:text-white">
      {/* Mobile top bar — hamburger toggle for the slide-in nav below */}
      <header className="md:hidden fixed top-0 inset-x-0 z-40 h-16 border-b-2 border-black dark:border-white bg-white dark:bg-black flex items-center justify-between px-4">
        <button
          onClick={() => setMobileNavOpen((v) => !v)}
          aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
          className="p-2 -ml-2 text-black dark:text-white"
        >
          {mobileNavOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
        <span className="text-xl font-black text-black dark:text-white">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>areweb
        </span>
        <div className="w-7" />
      </header>

      {mobileNavOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar — fixed slide-in panel on mobile, static on desktop */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 border-r-2 border-black dark:border-white bg-white dark:bg-black flex flex-col transform transition-transform duration-200 md:static md:z-auto md:w-72 md:flex-shrink-0 md:translate-x-0 ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-5 py-6 border-b-2 border-black dark:border-white">
          <span className="text-2xl font-black text-black dark:text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">V</span>areweb
          </span>
          <p className="text-xs font-bold uppercase tracking-widest text-black dark:text-white mt-1">Client Portal</p>
        </div>
        <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto">
          {NAV.map(({ href, label, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-lg text-base font-bold border-2 transition-colors ${
                  active
                    ? 'bg-vare-purple text-white border-vare-purple'
                    : 'text-black dark:text-white border-transparent hover:border-black dark:hover:border-white'
                }`}
              >
                <Icon className="w-6 h-6 flex-shrink-0" /> {label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t-2 border-black dark:border-white space-y-1">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3.5 rounded-lg text-base font-bold text-black dark:text-white border-2 border-transparent hover:border-black dark:hover:border-white"
          >
            <LogOut className="w-6 h-6" /> Logout
          </button>
          {name && <p className="px-4 pt-1 text-sm font-semibold text-black dark:text-white truncate">{name}</p>}
        </div>
      </aside>

      <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-8 pt-24 md:pt-8">
        <AccessibleModeProvider>{children}</AccessibleModeProvider>
      </main>
    </div>
  );
}
