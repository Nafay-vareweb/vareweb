'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { LucideIcon } from 'lucide-react';
import { ChevronRight, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Settings, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ThemeMenu } from '@/components/console/ThemeMenu';
import { useStoredValue } from '@/hooks/useStoredValue';
import { PersonAvatar } from '@/components/console/PersonAvatar';
import { ConsoleSplash, endConsoleSplash, useConsoleSplashTicket } from '@/components/console/ConsoleSplash';

export interface ConsoleNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Match the pathname exactly instead of by prefix (dashboards). */
  exact?: boolean;
  badge?: number;
}

export interface ConsoleNavSection {
  label?: string;
  items: ConsoleNavItem[];
}

export interface ConsoleUser {
  name: string | null;
  email: string | null;
  subtitle?: string | null;
  avatarUrl?: string | null;
}

interface ConsoleShellProps {
  /** Shown under the wordmark — "Admin" or "Employee Portal". */
  productLabel: string;
  homeHref: string;
  nav: ConsoleNavSection[];
  user: ConsoleUser;
  accountHref: string;
  onLogout: () => void;
  notificationSlot?: ReactNode;
  showSiteLink?: boolean;
  children: ReactNode;
}

const COLLAPSE_KEY = 'console.sidebar.collapsed';

function isActive(pathname: string, item: ConsoleNavItem) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

const SEGMENT_LABELS: Record<string, string> = {
  new: 'New',
  edit: 'Edit',
  import: 'Import',
};

// Breadcrumbs derived from the nav itself: the longest nav href that
// prefixes the current path is the section; anything after it (ids, /new,
// /edit) becomes a trailing crumb. Keeps crumbs in sync with the menu
// without a per-page registry.
function useBreadcrumbs(pathname: string, homeHref: string, nav: ConsoleNavSection[]) {
  return useMemo(() => {
    const items = nav.flatMap((s) => s.items);
    const crumbs: { label: string; href?: string }[] = [{ label: 'Dashboard', href: homeHref }];
    if (pathname === homeHref) return [{ label: 'Dashboard' }];

    const match = items
      .filter((i) => i.href !== homeHref && (pathname === i.href || pathname.startsWith(`${i.href}/`)))
      .sort((a, b) => b.href.length - a.href.length)[0];

    if (!match) {
      const last = pathname.split('/').filter(Boolean).pop() ?? '';
      crumbs.push({ label: SEGMENT_LABELS[last] ?? last.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase()) });
      return crumbs;
    }

    const rest = pathname.slice(match.href.length).split('/').filter(Boolean);
    crumbs.push({ label: match.label, href: rest.length ? match.href : undefined });
    if (rest.length) {
      const tail = rest[rest.length - 1];
      crumbs.push({ label: SEGMENT_LABELS[tail] ?? (rest.length === 1 ? 'Details' : tail.replace(/-/g, ' ')) });
    }
    return crumbs;
  }, [pathname, homeHref, nav]);
}

function Wordmark({ compact }: { compact?: boolean }) {
  return (
    <span className="text-[17px] font-black tracking-tight text-foreground">
      <span className="text-vare-pink">V</span>
      {!compact && 'areweb'}
    </span>
  );
}

function NavLink({ item, active, collapsed, onNavigate }: { item: ConsoleNavItem; active: boolean; collapsed: boolean; onNavigate?: () => void }) {
  const Icon = item.icon;
  const badge = item.badge && item.badge > 0 ? (item.badge > 99 ? '99+' : String(item.badge)) : null;

  const link = (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group relative flex items-center gap-3 rounded-lg text-[13.5px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60',
        collapsed ? 'h-9 w-9 justify-center mx-auto' : 'h-9 px-3',
        active
          ? 'bg-accent text-accent-foreground font-medium'
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
      )}
    >
      {active && !collapsed && <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-primary" aria-hidden />}
      <Icon className={cn('size-4 shrink-0', active ? 'text-primary dark:text-[var(--console-brand-text)]' : '')} />
      {!collapsed && <span className="truncate">{item.label}</span>}
      {badge && !collapsed && (
        <span className="ml-auto rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold leading-none text-primary-foreground tabular-nums">
          {badge}
        </span>
      )}
      {badge && collapsed && <span className="absolute right-1 top-1 size-2 rounded-full bg-vare-pink" aria-hidden />}
      {badge && <span className="sr-only">({badge} new)</span>}
    </Link>
  );

  if (!collapsed) return link;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent side="right">
        {item.label}
        {badge ? ` · ${badge}` : ''}
      </TooltipContent>
    </Tooltip>
  );
}

function SidebarBody({
  nav,
  pathname,
  collapsed,
  productLabel,
  homeHref,
  onNavigate,
}: {
  nav: ConsoleNavSection[];
  pathname: string;
  collapsed: boolean;
  productLabel: string;
  homeHref: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      <div className={cn('flex h-14 shrink-0 items-center border-b', collapsed ? 'justify-center px-2' : 'px-5')}>
        <Link href={homeHref} onClick={onNavigate} className="flex flex-col leading-none outline-none focus-visible:ring-2 focus-visible:ring-ring/60 rounded">
          <Wordmark compact={collapsed} />
          {!collapsed && (
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">{productLabel}</span>
          )}
        </Link>
      </div>
      <nav aria-label="Main" className={cn('flex-1 overflow-y-auto py-4', collapsed ? 'px-2' : 'px-3')}>
        <div className="space-y-5">
          {nav.map((section, i) => (
            <div key={section.label ?? i}>
              {section.label && !collapsed && (
                <p className="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground/80">
                  {section.label}
                </p>
              )}
              {section.label && collapsed && i > 0 && <div className="mx-2 mb-2 border-t" aria-hidden />}
              <ul className="space-y-0.5">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <NavLink item={item} active={isActive(pathname, item)} collapsed={collapsed} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>
    </>
  );
}

function UserMenu({ user, accountHref, onLogout, showSiteLink }: { user: ConsoleUser; accountHref: string; onLogout: () => void; showSiteLink?: boolean }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="flex items-center gap-2 rounded-full p-0.5 pr-0.5 sm:pr-2 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/60"
        aria-label="Account menu"
      >
        <PersonAvatar src={user.avatarUrl} name={user.name ?? user.email} className="size-8" />
        <span className="hidden sm:block max-w-[140px] truncate text-sm font-medium">{user.name ?? '…'}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="font-normal">
          <p className="truncate text-sm font-medium">{user.name ?? 'Signed in'}</p>
          {user.email && <p className="truncate text-xs text-muted-foreground">{user.email}</p>}
          {user.subtitle && <p className="truncate text-xs text-muted-foreground">{user.subtitle}</p>}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={accountHref}>
            <Settings className="size-4" /> Account settings
          </Link>
        </DropdownMenuItem>
        {showSiteLink && (
          <DropdownMenuItem asChild>
            <a href="/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="size-4" /> View website
            </a>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={onLogout} variant="destructive">
          <LogOut className="size-4" /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function ConsoleShell({
  productLabel,
  homeHref,
  nav,
  user,
  accountHref,
  onLogout,
  notificationSlot,
  showSiteLink,
  children,
}: ConsoleShellProps) {
  const pathname = usePathname() ?? homeHref;
  // Remembered per viewer; expanded on the server and until storage is read.
  const [storedCollapsed, setStoredCollapsed] = useStoredValue(COLLAPSE_KEY);
  const collapsed = storedCollapsed === '1';
  const [mobileOpen, setMobileOpen] = useState(false);
  const crumbs = useBreadcrumbs(pathname, homeHref, nav);
  // Right after sign-in: keep the loading screen up until the user has loaded.
  const splashTicket = useConsoleSplashTicket();
  const [splashDone, setSplashDone] = useState(false);

  // Close the mobile drawer whenever the route changes (including browser
  // back/forward) — state adjusted during render, React's recommended
  // alternative to a setState-in-effect.
  const [drawerPath, setDrawerPath] = useState(pathname);
  if (drawerPath !== pathname) {
    setDrawerPath(pathname);
    setMobileOpen(false);
  }

  // Radix portals (menus, dialogs, toasts) render under <body>, outside
  // .console-root — this attribute gives them the same design tokens.
  useEffect(() => {
    document.documentElement.setAttribute('data-console', '');
    return () => document.documentElement.removeAttribute('data-console');
  }, []);

  const toggleCollapsed = () => setStoredCollapsed(collapsed ? '0' : '1');

  return (
    <div className="console-root min-h-screen bg-[var(--console-canvas)] text-foreground font-sans">
      {splashTicket && !splashDone && (
        <ConsoleSplash
          ticket={splashTicket}
          ready={Boolean(user.name || user.email)}
          onDone={() => {
            endConsoleSplash();
            setSplashDone(true);
          }}
        />
      )}
      <a
        href="#console-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:shadow"
      >
        Skip to content
      </a>

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-30 hidden flex-col border-r bg-[var(--console-sidebar)] transition-[width] duration-200 ease-out lg:flex',
          collapsed ? 'w-[68px]' : 'w-[248px]'
        )}
      >
        <SidebarBody nav={nav} pathname={pathname} collapsed={collapsed} productLabel={productLabel} homeHref={homeHref} />
        <div className={cn('border-t p-2', collapsed && 'flex justify-center')}>
          <button
            type="button"
            onClick={toggleCollapsed}
            className={cn(
              'flex h-9 items-center gap-3 rounded-lg text-[13px] text-muted-foreground hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60',
              collapsed ? 'w-9 justify-center' : 'w-full px-3'
            )}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
          >
            {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
            {!collapsed && 'Collapse'}
          </button>
        </div>
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[280px] max-w-[85vw] gap-0 bg-[var(--console-sidebar)] p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SidebarBody
            nav={nav}
            pathname={pathname}
            collapsed={false}
            productLabel={productLabel}
            homeHref={homeHref}
            onNavigate={() => setMobileOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <div className={cn('flex min-h-screen flex-col transition-[padding] duration-200 ease-out', collapsed ? 'lg:pl-[68px]' : 'lg:pl-[248px]')}>
        <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b bg-background/85 px-3 backdrop-blur supports-[backdrop-filter]:bg-background/70 sm:px-5">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="size-5" />
          </button>
          <span className="lg:hidden">
            <Wordmark />
          </span>

          <nav aria-label="Breadcrumb" className="hidden min-w-0 lg:block">
            <ol className="flex items-center gap-1.5 text-sm">
              {crumbs.map((c, i) => (
                <li key={`${c.label}-${i}`} className="flex min-w-0 items-center gap-1.5">
                  {i > 0 && <ChevronRight className="size-3.5 shrink-0 text-muted-foreground/60" aria-hidden />}
                  {c.href ? (
                    <Link href={c.href} className="truncate text-muted-foreground hover:text-foreground">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="truncate font-medium" aria-current="page">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="ml-auto flex items-center gap-1">
            {notificationSlot}
            <ThemeMenu />
            <div className="ml-1">
              <UserMenu user={user} accountHref={accountHref} onLogout={onLogout} showSiteLink={showSiteLink} />
            </div>
          </div>
        </header>

        <main id="console-main" className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1400px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
