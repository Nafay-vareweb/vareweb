'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { AlertTriangle, ArrowDownRight, ArrowUpRight, Minus, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

// Small, dependency-free building blocks shared by every console page so
// spacing, type scale and states stay identical across admin and portal.

export function PageHeader({
  title,
  description,
  actions,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="min-w-0">
        <h1 className="text-[22px] font-semibold leading-tight tracking-tight sm:text-2xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({
  title,
  description,
  actions,
  children,
  className,
  bodyClassName,
  id,
}: {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn('rounded-xl border bg-card shadow-[0_1px_2px_rgba(16,16,20,0.04)]', className)}>
      {(title || actions) && (
        <header className="flex items-start justify-between gap-3 border-b px-5 py-3.5">
          <div className="min-w-0">
            {title && <h2 className="text-[14px] font-semibold leading-6">{title}</h2>}
            {description && <p className="text-xs text-muted-foreground">{description}</p>}
          </div>
          {actions && <div className="flex shrink-0 items-center gap-1.5">{actions}</div>}
        </header>
      )}
      <div className={cn('p-5', bodyClassName)}>{children}</div>
    </section>
  );
}

export function compactNumber(n: number): string {
  if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (Math.abs(n) >= 10_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return n.toLocaleString('en-US');
}

export function percent(n: number | null | undefined, digits = 0): string {
  if (n === null || n === undefined || !Number.isFinite(n)) return '—';
  return `${(n * 100).toFixed(digits)}%`;
}

/**
 * Change vs. the previous period. `goodDirection` decides the color: more
 * leads is good, more failed emails is not. Always icon + sign + text, so
 * direction never relies on color alone.
 */
export function Delta({
  current,
  previous,
  goodDirection = 'up',
  label = 'vs previous period',
}: {
  current: number;
  previous: number;
  goodDirection?: 'up' | 'down';
  label?: string;
}) {
  if (previous === 0 && current === 0) {
    return <span className="text-xs text-muted-foreground">No change {label}</span>;
  }
  if (previous === 0) {
    return <span className="text-xs text-muted-foreground">New activity {label}</span>;
  }
  const change = (current - previous) / previous;
  const flat = Math.abs(change) < 0.005;
  const up = change > 0;
  const good = flat ? null : (up && goodDirection === 'up') || (!up && goodDirection === 'down');
  const Icon = flat ? Minus : up ? ArrowUpRight : ArrowDownRight;
  return (
    <span className="inline-flex items-center gap-1 text-xs">
      <span
        className={cn(
          'inline-flex items-center gap-0.5 font-medium',
          good === true && 'text-[var(--status-good-text)]',
          good === false && 'text-[var(--status-critical)]',
          good === null && 'text-muted-foreground'
        )}
      >
        <Icon className="size-3.5" aria-hidden />
        {flat ? '0%' : `${up ? '+' : '−'}${Math.abs(change * 100).toFixed(Math.abs(change) < 0.1 ? 1 : 0)}%`}
      </span>
      <span className="text-muted-foreground">{label}</span>
    </span>
  );
}

export function StatTile({
  label,
  value,
  icon: Icon,
  hint,
  href,
  loading,
  emphasis,
}: {
  label: string;
  value: ReactNode;
  icon?: LucideIcon;
  hint?: ReactNode;
  href?: string;
  loading?: boolean;
  emphasis?: boolean;
}) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] text-muted-foreground">{label}</p>
        {Icon && <Icon className="size-4 text-muted-foreground/70" aria-hidden />}
      </div>
      {loading ? (
        <div className="mt-2 h-8 w-20 animate-pulse rounded-md bg-muted" />
      ) : (
        <p className={cn('mt-1.5 font-semibold tracking-tight', emphasis ? 'text-[32px] leading-10' : 'text-[26px] leading-9')}>{value}</p>
      )}
      {hint && <div className="mt-1 min-h-4">{loading ? <div className="h-3.5 w-28 animate-pulse rounded bg-muted" /> : hint}</div>}
    </>
  );
  const className =
    'block rounded-xl border bg-card p-4 shadow-[0_1px_2px_rgba(16,16,20,0.04)] transition-colors sm:p-5';
  if (href) {
    return (
      <Link href={href} className={cn(className, 'hover:border-foreground/15 outline-none focus-visible:ring-2 focus-visible:ring-ring/60')}>
        {body}
      </Link>
    );
  }
  return <div className={className}>{body}</div>;
}

/**
 * Single ratio against a limit. The unfilled track is a light step of the
 * same color as the fill (dataviz meter spec), and the numbers are always
 * printed — the bar never carries the value alone.
 */
export function Meter({
  label,
  value,
  max,
  display,
  caption,
  tone = 'brand',
}: {
  label: string;
  value: number;
  max: number;
  display: ReactNode;
  caption?: ReactNode;
  tone?: 'brand' | 'good' | 'warning' | 'critical';
}) {
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const color =
    tone === 'good'
      ? 'var(--status-good)'
      : tone === 'warning'
        ? 'var(--status-warning)'
        : tone === 'critical'
          ? 'var(--status-critical)'
          : 'var(--pipeline-3)';
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[13px] font-medium">{label}</p>
        <p className="text-[13px] font-semibold tabular-nums">{display}</p>
      </div>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full"
        style={{ background: `color-mix(in srgb, ${color} 18%, transparent)` }}
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
      >
        <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${ratio * 100}%`, background: color }} />
      </div>
      {caption && <p className="mt-1.5 text-xs text-muted-foreground">{caption}</p>}
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon?: LucideIcon;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center px-6 py-10 text-center', className)}>
      {Icon && (
        <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted">
          <Icon className="size-5 text-muted-foreground" aria-hidden />
        </div>
      )}
      <p className="text-sm font-medium">{title}</p>
      {description && <p className="mt-1 max-w-sm text-xs text-muted-foreground">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex items-center justify-between gap-4 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
      <div className="flex items-center gap-2.5 text-sm text-destructive">
        <AlertTriangle className="size-4 shrink-0" aria-hidden />
        {message}
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="shrink-0">
          <RefreshCw className="size-3.5" /> Retry
        </Button>
      )}
    </div>
  );
}

export function SkeletonRows({ rows = 4, className }: { rows?: number; className?: string }) {
  return (
    <div className={cn('space-y-3', className)} aria-hidden>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="size-8 animate-pulse rounded-full bg-muted" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3 w-2/5 animate-pulse rounded bg-muted" />
            <div className="h-3 w-3/5 animate-pulse rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}

const PILL_TONES = {
  neutral: 'bg-muted text-muted-foreground',
  brand: 'bg-accent text-accent-foreground',
  good: 'bg-[color-mix(in_srgb,var(--status-good)_14%,transparent)] text-[var(--status-good-text)]',
  warning: 'bg-[color-mix(in_srgb,var(--status-warning)_20%,transparent)] text-amber-800 dark:text-amber-300',
  critical: 'bg-[color-mix(in_srgb,var(--status-critical)_12%,transparent)] text-[var(--status-critical)] dark:text-red-400',
  info: 'bg-[color-mix(in_srgb,var(--series-1)_12%,transparent)] text-[var(--series-1)] dark:text-sky-300',
} as const;

export type PillTone = keyof typeof PILL_TONES;

export function StatusPill({ tone = 'neutral', children, icon: Icon, className }: { tone?: PillTone; children: ReactNode; icon?: LucideIcon; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium leading-4',
        PILL_TONES[tone],
        className
      )}
    >
      {Icon && <Icon className="size-3" aria-hidden />}
      {children}
    </span>
  );
}

/** Identity swatch for a categorical series — text stays in text tokens. */
export function SeriesDot({ color, className }: { color: string; className?: string }) {
  return <span className={cn('inline-block size-2 shrink-0 rounded-full', className)} style={{ background: color }} aria-hidden />;
}
