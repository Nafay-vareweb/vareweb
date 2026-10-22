'use client';

import { useEffect, useState, type FormEvent, type KeyboardEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { LucideIcon } from 'lucide-react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  Clock,
  Eye,
  EyeOff,
  Inbox,
  KeyRound,
  Loader2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { displaySerif } from '@/lib/fonts';
import { safeRedirectPath } from '@/lib/safeRedirect';
import { ConsoleSplash, beginConsoleSplash, endConsoleSplash, type SplashTicket } from '@/components/console/ConsoleSplash';
import { BRAND_IMAGES } from '@/lib/brandImages';

export type SignInArea = 'admin' | 'portal';

interface AreaCopy {
  endpoint: string;
  home: string;
  label: string;
  headline: [string, string];
  features: { icon: LucideIcon; text: string }[];
  subtitle: string;
  emailPlaceholder: string;
  help: string;
}

const AREAS: Record<SignInArea, AreaCopy> = {
  admin: {
    endpoint: '/api/admin/auth/login',
    home: '/admin',
    label: 'Admin console',
    headline: ['Every lead, client and teammate,', 'in one clear view.'],
    features: [
      { icon: Inbox, text: 'Every lead, with its follow-up and email delivery status' },
      { icon: Building2, text: 'Client projects, files and updates in one workspace' },
      { icon: ShieldCheck, text: 'Role-based access with a full activity log' },
    ],
    subtitle: 'Sign in to the Vareweb admin console.',
    emailPlaceholder: 'you@vareweb.com',
    help: 'Forgot your password? Contact the site administrator.',
  },
  portal: {
    endpoint: '/api/portal/auth/login',
    home: '/portal',
    label: 'Employee portal',
    headline: ['Your whole workday,', 'beautifully in order.'],
    features: [
      { icon: Clock, text: 'Check in, take breaks and check out in a tap' },
      { icon: CalendarDays, text: 'Request leave and follow every approval' },
      { icon: Wallet, text: 'Payslips, announcements and daily reports' },
    ],
    subtitle: 'Sign in to the Vareweb employee portal.',
    emailPlaceholder: 'you@example.com',
    help: 'Forgot your password? Ask an admin to reset it for you.',
  },
};

/**
 * Split-screen sign-in shared by the admin console and the employee portal:
 * a fixed dark brand panel (a compact header band on phones) beside a
 * theme-aware form.
 */
export function ConsoleSignIn({ area }: { area: SignInArea }) {
  const copy = AREAS[area];
  return (
    <div className="console-root flex min-h-dvh flex-col bg-[var(--console-canvas)] text-foreground lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <BrandPanel copy={copy} />
      <main className="relative z-10 -mt-7 flex flex-1 flex-col rounded-t-[28px] bg-[var(--console-canvas)] px-5 pb-8 pt-9 sm:-mt-9 sm:rounded-t-[36px] sm:px-10 sm:pt-12 lg:mt-0 lg:min-h-dvh lg:rounded-none lg:px-14 lg:py-10">
        <BackToSite className="hidden self-start text-muted-foreground hover:text-foreground lg:inline-flex" />
        <div className="flex flex-1 items-center justify-center lg:py-10">
          <div className="vw-rise w-full max-w-[400px]">
            <p className="mb-6 hidden w-fit items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground lg:inline-flex">
              <LockKeyhole className="size-3.5 text-[var(--console-brand-text)]" aria-hidden />
              Secure sign-in · {copy.label}
            </p>
            <h1
              className={cn(displaySerif.className, 'text-[34px] leading-tight sm:text-[40px]')}
              style={{ fontWeight: 500, letterSpacing: '-0.02em' }}
            >
              Welcome back
            </h1>
            <p className="mt-1.5 text-[15px] text-muted-foreground">{copy.subtitle}</p>
            <SignInForm area={area} copy={copy} />
            <p className="mt-6 flex gap-2.5 text-[13px] leading-relaxed text-muted-foreground">
              <KeyRound className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span>{copy.help}</span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

function BackToSite({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md text-[13px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/60',
        className
      )}
    >
      <ArrowLeft className="size-4" aria-hidden />
      Back to website
    </Link>
  );
}

function BrandPanel({ copy }: { copy: AreaCopy }) {
  return (
    <section
      aria-label={`Vareweb ${copy.label}`}
      className="relative isolate overflow-hidden bg-[#0e0818] px-5 pb-16 pt-5 text-white sm:px-10 sm:pb-20 sm:pt-7 lg:flex lg:min-h-dvh lg:flex-col lg:px-12 lg:py-11 xl:px-16 xl:py-14"
    >
      <BrandBackdrop />

      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-3">
          <Image src={BRAND_IMAGES.hoverLogo} alt="" width={723} height={508} className="h-7 w-auto" priority />
          <span className="h-6 w-px bg-white/20" aria-hidden />
          <span className="text-[17px] font-semibold tracking-tight">Vareweb</span>
        </span>
        <BackToSite className="text-white/70 hover:text-white focus-visible:ring-white/60 lg:hidden" />
      </div>

      <div className="mt-10 sm:mt-14 lg:my-auto lg:py-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/60">{copy.label}</p>
        <p
          className={cn(displaySerif.className, 'mt-4 text-[32px] leading-[1.06] sm:text-[44px] lg:text-[46px] xl:text-[56px]')}
          style={{ letterSpacing: '-0.02em' }}
        >
          {copy.headline[0]}
          <br />
          <em className="bg-gradient-to-r from-[#dccaf8] via-[#eab9e8] to-[#ff9fd2] bg-clip-text pr-[0.08em] italic text-transparent">
            {copy.headline[1]}
          </em>
        </p>
        <ul className="mt-10 hidden space-y-4 lg:block xl:mt-12">
          {copy.features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3.5 text-[15px] leading-snug text-white/80">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/10">
                <Icon className="size-[18px] text-white/85" aria-hidden />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>

      <p className="hidden text-xs text-white/45 lg:block">Vareweb · Websites, marketing &amp; automation</p>
    </section>
  );
}

// Two drifting light blooms in the brand colors, a faint grid, and a
// gradient arc that echoes the swoosh in the Vareweb mark.
function BrandBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="auth-drift absolute -right-40 -top-48 size-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(124,77,187,0.55),rgba(124,77,187,0))]" />
      <div className="auth-drift-reverse absolute -bottom-56 -left-48 size-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(236,0,140,0.22),rgba(236,0,140,0))]" />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_75%_65%_at_30%_40%,black,transparent)]" />
      {/* Kept in the bottom-right corner, clear of the copy; the phone header band is too short for it. */}
      <svg className="absolute inset-0 hidden size-full lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="console-sign-in-arc" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#7c4dbb" stopOpacity="0" />
            <stop offset="0.55" stopColor="#b18cf0" stopOpacity="0.5" />
            <stop offset="1" stopColor="#ec008c" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path d="M 40 106 C 62 102, 88 92, 106 64" stroke="url(#console-sign-in-arc)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d="M 52 109 C 72 105, 93 97, 108 77" stroke="url(#console-sign-in-arc)" strokeWidth="1" strokeOpacity="0.45" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

const FIELD =
  'h-12 w-full rounded-xl border bg-card pl-11 text-base text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground/60 hover:border-foreground/20 focus:border-[var(--ring)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--ring)_18%,transparent)] sm:text-[15px]';
const FIELD_ICON =
  'pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground/70 transition-colors group-focus-within:text-[var(--console-brand-text)]';

// If the dashboard hasn't replaced this page by then, something went wrong.
const NAVIGATION_TIMEOUT_MS = 12_000;

function SignInForm({ area, copy }: { area: SignInArea; copy: AreaCopy }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [splash, setSplash] = useState<SplashTicket | null>(null);

  useEffect(() => {
    if (!splash) return;
    const id = window.setTimeout(() => {
      endConsoleSplash();
      setSplash(null);
      setLoading(false);
      setError('You are signed in, but the dashboard is taking too long to open. Refresh the page to continue.');
    }, NAVIGATION_TIMEOUT_MS);
    return () => window.clearTimeout(id);
  }, [splash]);

  const trackCapsLock = (e: KeyboardEvent<HTMLInputElement>) => setCapsLock(e.getModifierState?.('CapsLock') ?? false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    let data: { ok?: boolean; error?: string; name?: string } = {};
    try {
      const res = await fetch(copy.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      data = await res.json().catch(() => ({ ok: false, error: res.status === 429 ? 'Too many attempts. Please wait a few minutes and try again.' : 'Login failed.' }));
    } catch {
      data = { ok: false, error: 'Could not reach the server. Check your connection and try again.' };
    }
    if (!data.ok) {
      setLoading(false);
      setError(data.error || 'Login failed.');
      return;
    }
    // The loading screen covers the hand-off; the dashboard keeps showing it
    // (via the ticket) until it has loaded, then reveals itself.
    const ticket: SplashTicket = { area, name: typeof data.name === 'string' ? data.name : null, startedAt: Date.now() };
    beginConsoleSplash(ticket);
    setSplash(ticket);
    const redirect = new URLSearchParams(window.location.search).get('redirect');
    router.push(safeRedirectPath(redirect, copy.home));
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      {splash && <ConsoleSplash ticket={splash} />}
      <div>
        <label htmlFor="sign-in-email" className="mb-2 block text-[13px] font-medium">
          Email
        </label>
        <div className="group relative">
          <Mail className={FIELD_ICON} aria-hidden />
          <input
            id="sign-in-email"
            type="email"
            inputMode="email"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.emailPlaceholder}
            required
            autoFocus
            className={cn(FIELD, 'pr-4')}
          />
        </div>
      </div>

      <div>
        <label htmlFor="sign-in-password" className="mb-2 block text-[13px] font-medium">
          Password
        </label>
        <div className="group relative">
          <LockKeyhole className={FIELD_ICON} aria-hidden />
          <input
            id="sign-in-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={trackCapsLock}
            onKeyUp={trackCapsLock}
            onBlur={() => setCapsLock(false)}
            required
            aria-describedby={capsLock ? 'sign-in-caps' : undefined}
            className={cn(FIELD, 'pr-12')}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-xl text-muted-foreground transition-colors hover:text-foreground"
          >
            {showPassword ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}
          </button>
        </div>
        {capsLock && (
          <p id="sign-in-caps" className="mt-2 text-xs font-medium text-amber-700 dark:text-amber-300">
            Caps Lock is on.
          </p>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="flex gap-2.5 rounded-xl border border-destructive/30 bg-destructive/[0.06] px-3.5 py-3 text-sm text-destructive dark:text-red-400"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(135deg,#8a5bcb_0%,#633585_55%,#4a2478_100%)] text-[15px] font-medium text-white shadow-[0_10px_30px_-10px_rgba(99,53,133,0.75)] outline-none transition-[filter,transform] hover:brightness-110 focus-visible:ring-4 focus-visible:ring-[color-mix(in_srgb,var(--ring)_35%,transparent)] active:scale-[0.99] disabled:cursor-wait disabled:brightness-90"
      >
        {loading ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Signing in…
          </>
        ) : (
          <>
            Sign in
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}
