'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

export interface AdminNotification {
  id: string;
  kind: 'lead' | 'leave' | 'email' | 'followup';
  title: string;
  body: string;
  href: string;
  createdAt: string;
  isRead: boolean;
}

interface Counts {
  newLeads: number;
  pendingLeaves: number;
  overdueFollowUps: number;
}

const POLL_MS = 30_000;

/**
 * Admin notification center state. Also raises a toast when a new lead or
 * leave request arrives while the admin is anywhere in the dashboard (the
 * behavior the old per-feature pollers provided), and exposes the counts
 * that drive the sidebar badges.
 */
export function useAdminNotifications() {
  const [items, setItems] = useState<AdminNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [counts, setCounts] = useState<Counts>({ newLeads: 0, pendingLeaves: 0, overdueFollowUps: 0 });
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const knownIds = useRef<Set<string> | null>(null);
  const version = useRef(0);

  const load = useCallback(async () => {
    const startedAt = version.current;
    try {
      const res = await fetch('/api/admin/notifications', { cache: 'no-store' });
      if (res.status === 401) return;
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      if (startedAt !== version.current) return;

      const next: AdminNotification[] = data.items;
      const arrivals = knownIds.current
        ? next.filter((i) => (i.kind === 'lead' || i.kind === 'leave') && !knownIds.current!.has(i.id))
        : [];
      knownIds.current = new Set(next.map((i) => i.id));
      if (arrivals.length === 1) {
        toast.success(arrivals[0].title, { description: arrivals[0].body });
      } else if (arrivals.length > 1) {
        toast.success(`${arrivals.length} new notifications`);
      }

      setItems(next);
      setUnreadCount(data.unreadCount);
      setCounts(data.counts);
      setStatus('ready');
    } catch {
      setStatus((s) => (s === 'ready' ? s : 'error'));
    }
  }, []);

  useEffect(() => {
    load();
    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') load();
    }, POLL_MS);
    const onVisible = () => {
      if (document.visibilityState === 'visible') load();
    };
    window.addEventListener('focus', onVisible);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', onVisible);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [load]);

  const markAllRead = useCallback(async () => {
    version.current += 1;
    setItems((prev) => prev.map((i) => ({ ...i, isRead: true })));
    setUnreadCount(0);
    try {
      const res = await fetch('/api/admin/notifications/seen', { method: 'POST' });
      if (!res.ok) throw new Error();
    } catch {
      toast.error("Couldn't mark notifications as read.");
    }
    version.current += 1;
    await load();
  }, [load]);

  return { items, unreadCount, counts, status, reload: load, markAllRead };
}
