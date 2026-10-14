'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { Bell, BellOff, Check, CheckCheck, Loader2, Trash2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { timeAgo } from '@/lib/format';

export interface ConsoleNotification {
  id: string;
  title: string;
  body?: string | null;
  href?: string | null;
  createdAt: string;
  isRead: boolean;
}

interface NotificationCenterProps {
  items: ConsoleNotification[];
  unreadCount: number;
  status: 'loading' | 'ready' | 'error';
  emptyText?: string;
  /** Fired when an item is opened (navigates if it has an href). */
  onItemOpen?: (item: ConsoleNotification) => void;
  onToggleRead?: (item: ConsoleNotification) => void;
  onDelete?: (item: ConsoleNotification) => void;
  onMarkAllRead?: () => void;
  onClearAll?: () => void;
  onRetry?: () => void;
  onOpenChange?: (open: boolean) => void;
  footer?: ReactNode;
}

function IconAction({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onClick();
          }}
          className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
          aria-label={label}
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent side="left">{label}</TooltipContent>
    </Tooltip>
  );
}

export function NotificationCenter({
  items,
  unreadCount,
  status,
  emptyText = "You're all caught up.",
  onItemOpen,
  onToggleRead,
  onDelete,
  onMarkAllRead,
  onClearAll,
  onRetry,
  onOpenChange,
  footer,
}: NotificationCenterProps) {
  const [open, setOpen] = useState(false);
  const badge = unreadCount > 99 ? '99+' : String(unreadCount);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        className="relative inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
        aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : 'Notifications'}
      >
        <Bell className="size-[18px]" />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-vare-pink px-1 text-[10px] font-semibold leading-none text-white tabular-nums ring-2 ring-background">
            {badge}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-[380px] max-w-[calc(100vw-1.5rem)] p-0 overflow-hidden"
        // Focus the panel itself rather than its first button, so a tooltip
        // doesn't pop open the moment the panel appears; Tab still moves in.
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (e.currentTarget as HTMLElement | null)?.focus();
        }}
        aria-label="Notifications"
      >
        <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
          <div>
            <p className="text-sm font-semibold">Notifications</p>
            <p className="text-xs text-muted-foreground">{unreadCount > 0 ? `${unreadCount} unread` : 'No unread notifications'}</p>
          </div>
          <div className="flex items-center gap-0.5">
            {onMarkAllRead && unreadCount > 0 && (
              <IconAction label="Mark all as read" onClick={onMarkAllRead}>
                <CheckCheck className="size-4" />
              </IconAction>
            )}
            {onClearAll && items.length > 0 && (
              <IconAction label="Clear all" onClick={onClearAll}>
                <Trash2 className="size-4" />
              </IconAction>
            )}
          </div>
        </div>

        <div className="max-h-[min(440px,70vh)] overflow-y-auto overscroll-contain">
          {status === 'loading' && items.length === 0 ? (
            <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" /> Loading…
            </div>
          ) : status === 'error' && items.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm">
              <p className="text-muted-foreground">Couldn&apos;t load notifications.</p>
              {onRetry && (
                <button type="button" onClick={onRetry} className="mt-2 text-sm font-medium text-primary hover:underline dark:text-[var(--console-brand-text)]">
                  Try again
                </button>
              )}
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-10 text-center">
              <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted">
                <BellOff className="size-5 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">{emptyText}</p>
            </div>
          ) : (
            <ul className="divide-y">
              {items.map((n) => {
                const content = (
                  <>
                    <span
                      className={cn('mt-1.5 size-2 shrink-0 rounded-full', n.isRead ? 'bg-transparent' : 'bg-vare-pink')}
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1">
                      <span className={cn('block text-sm leading-snug', n.isRead ? 'text-foreground/80' : 'font-semibold')}>
                        {n.title}
                        {!n.isRead && <span className="sr-only"> (unread)</span>}
                      </span>
                      {n.body && <span className="mt-0.5 block text-xs text-muted-foreground line-clamp-2">{n.body}</span>}
                      <span className="mt-1 block text-[11px] text-muted-foreground/80">{timeAgo(n.createdAt)}</span>
                    </span>
                  </>
                );
                return (
                  <li key={n.id} className={cn('group relative', !n.isRead && 'bg-accent/40')}>
                    {n.href ? (
                      <Link
                        href={n.href}
                        onClick={() => {
                          onItemOpen?.(n);
                          handleOpenChange(false);
                        }}
                        className="flex gap-3 px-4 py-3 pr-20 outline-none hover:bg-muted/60 focus-visible:bg-muted/60"
                      >
                        {content}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onItemOpen?.(n)}
                        className="flex w-full gap-3 px-4 py-3 pr-20 text-left outline-none hover:bg-muted/60 focus-visible:bg-muted/60"
                      >
                        {content}
                      </button>
                    )}
                    {(onToggleRead || onDelete) && (
                      <div className="absolute right-2 top-2.5 flex items-center gap-0.5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                        {onToggleRead && (
                          <IconAction label={n.isRead ? 'Mark as unread' : 'Mark as read'} onClick={() => onToggleRead(n)}>
                            <Check className="size-3.5" />
                          </IconAction>
                        )}
                        {onDelete && (
                          <IconAction label="Delete notification" onClick={() => onDelete(n)}>
                            <X className="size-3.5" />
                          </IconAction>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        {footer && <div className="border-t px-4 py-2.5">{footer}</div>}
      </PopoverContent>
    </Popover>
  );
}
