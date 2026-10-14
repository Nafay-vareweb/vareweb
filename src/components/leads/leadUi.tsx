'use client';

import { useEffect, useRef, useState } from 'react';
import { AlarmClock, Check, Copy, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { StatusPill, SeriesDot, type PillTone } from '@/components/console/primitives';
import {
  LEAD_TYPE_META,
  TERMINAL_LEAD_STATUSES,
  copyTextToClipboard,
  formatLeadForClipboard,
  leadStatusLabel,
  type LeadLike,
  type LeadStatusId,
  type LeadTypeId,
} from '@/lib/leads';

export interface LeadRecord extends LeadLike {
  company: string;
  updatedAt: string;
  statusChangedAt: string | null;
  followUpAt: string | null;
  notes: string | null;
  assignedTo: { id: string; name: string } | null;
  // Null in the employee portal — delivery status is admin-only.
  delivery: {
    ghlSynced: boolean;
    internalEmail: string | null;
    autoReply: { status: string; templateKey: string | null; error: string | null } | null;
  } | null;
}

export function LeadTypeBadge({ type, className }: { type: string; className?: string }) {
  const meta = LEAD_TYPE_META[type as LeadTypeId];
  return (
    <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-background px-2 py-0.5 text-[11px] font-medium text-foreground/80', className)}>
      <SeriesDot color={meta ? `var(${meta.seriesVar})` : 'var(--series-muted)'} />
      {meta?.label ?? type}
    </span>
  );
}

const STATUS_TONES: Record<string, PillTone> = {
  new: 'info',
  contacted: 'brand',
  qualified: 'brand',
  converted: 'good',
  won: 'good',
  lost: 'critical',
  fake: 'neutral',
};

export function LeadStatusBadge({ status }: { status: string }) {
  return <StatusPill tone={STATUS_TONES[status] ?? 'neutral'}>{leadStatusLabel(status)}</StatusPill>;
}

export function followUpState(iso: string | null, status: string, now = new Date()): 'none' | 'done' | 'overdue' | 'today' | 'upcoming' {
  if (!iso) return 'none';
  if (TERMINAL_LEAD_STATUSES.includes(status as LeadStatusId)) return 'done';
  const d = new Date(iso);
  if (d.getTime() < now.getTime()) return 'overdue';
  if (d.toDateString() === now.toDateString()) return 'today';
  return 'upcoming';
}

export function FollowUpLabel({ iso, status }: { iso: string | null; status: string }) {
  const state = followUpState(iso, status);
  if (state === 'none') return <span className="text-xs text-muted-foreground">—</span>;
  const d = new Date(iso!);
  const sameYear = d.getFullYear() === new Date().getFullYear();
  const text =
    state === 'today'
      ? `Today, ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
      : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }) });
  if (state === 'overdue') {
    return (
      <StatusPill tone="critical" icon={AlarmClock}>
        Overdue · {text}
      </StatusPill>
    );
  }
  if (state === 'today') return <StatusPill tone="warning" icon={AlarmClock}>{text}</StatusPill>;
  return <span className={cn('text-xs', state === 'done' ? 'text-muted-foreground line-through' : 'text-foreground/80')}>{text}</span>;
}

/**
 * Copies every legitimate submitted field (formatLeadForClipboard) with a
 * visible busy → done state and a toast either way.
 */
export function CopyLeadButton({
  lead,
  size = 'sm',
  variant = 'outline',
  label = 'Copy details',
  className,
  iconOnly = false,
}: {
  lead: LeadLike;
  size?: 'sm' | 'default';
  variant?: 'outline' | 'default' | 'secondary' | 'ghost';
  label?: string;
  className?: string;
  iconOnly?: boolean;
}) {
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const timer = useRef<number | null>(null);
  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (state === 'busy') return;
    setState('busy');
    const ok = await copyTextToClipboard(formatLeadForClipboard(lead));
    if (ok) {
      setState('done');
      toast.success('Lead details copied', { description: lead.name || lead.email || undefined });
      timer.current = window.setTimeout(() => setState('idle'), 2000);
    } else {
      setState('idle');
      toast.error("Couldn't copy to the clipboard", { description: 'Your browser blocked clipboard access. Open the lead and select the text manually.' });
    }
  };

  const Icon = state === 'busy' ? Loader2 : state === 'done' ? Check : Copy;
  const text = state === 'done' ? 'Copied' : label;
  return (
    <Button
      type="button"
      size={iconOnly ? 'icon' : size}
      variant={variant}
      onClick={handleCopy}
      disabled={state === 'busy'}
      className={cn(iconOnly && 'size-8', className)}
      aria-label={iconOnly ? `${label} for ${lead.name || lead.email || 'this lead'}` : undefined}
      aria-live="polite"
    >
      <Icon className={cn('size-3.5', state === 'busy' && 'animate-spin', state === 'done' && 'text-[var(--status-good-text)]')} />
      {!iconOnly && text}
    </Button>
  );
}

const KNOWN_LINE_LABELS = ['Current Website', 'Approximate Budget', 'Ideal Start Timeline', 'How They Found Us'];
const LABELED_LINE = new RegExp(`^(${KNOWN_LINE_LABELS.join('|')}):\\s?(.*)$`);

/** Multiline submitted text, with the contact form's appended "Label: value" lines bolded. */
export function SubmittedText({ value }: { value: string }) {
  const lines = value.split(/\r?\n/);
  return (
    <p className="whitespace-pre-wrap break-words text-sm leading-6">
      {lines.map((line, i) => {
        const match = line.match(LABELED_LINE);
        return (
          <span key={i}>
            {match ? (
              <>
                <strong className="font-semibold">{match[1]}:</strong> {match[2]}
              </>
            ) : (
              line
            )}
            {i < lines.length - 1 && '\n'}
          </span>
        );
      })}
    </p>
  );
}

export function selectClassName(extra?: string) {
  return cn(
    'h-8 rounded-md border border-input bg-background px-2 text-[13px] text-foreground outline-none transition-colors hover:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring/50 disabled:opacity-50',
    extra
  );
}
