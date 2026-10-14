'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

export interface EmployeeNotification {
  id: string;
  type: string;
  title: string;
  body: string;
  link: string | null;
  isRead: boolean;
  createdAt: string;
}

const POLL_MS = 30_000;
const CHANNEL_NAME = 'vareweb:portal-notifications';

type Status = 'loading' | 'ready' | 'error';

/**
 * The employee bell's single source of truth.
 *
 * - Server is authoritative: deletes/read-state persist in the database and
 *   every fetch is `no-store`, so nothing deleted comes back on refresh,
 *   re-login, or another device.
 * - Optimistic UI without flicker: local mutations are tracked (hidden ids,
 *   pending read overrides) and re-applied over any poll that lands while a
 *   request is still in flight; a version counter drops responses that were
 *   started before a mutation.
 * - Tabs stay in sync through a BroadcastChannel ping after every change.
 */
export function useEmployeeNotifications() {
  const [items, setItems] = useState<EmployeeNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [status, setStatus] = useState<Status>('loading');

  const hidden = useRef(new Set<string>());
  const readOverrides = useRef(new Map<string, boolean>());
  const version = useRef(0);
  const itemsRef = useRef<EmployeeNotification[]>([]);
  const unreadRef = useRef(0);
  const channel = useRef<BroadcastChannel | null>(null);

  const commit = useCallback((next: EmployeeNotification[], unread: number) => {
    itemsRef.current = next;
    unreadRef.current = Math.max(0, unread);
    setItems(next);
    setUnreadCount(unreadRef.current);
  }, []);

  const applyServer = useCallback(
    (list: EmployeeNotification[], serverUnread: number) => {
      let unread = serverUnread;
      const visible: EmployeeNotification[] = [];
      for (const n of list) {
        if (hidden.current.has(n.id)) {
          if (!n.isRead) unread -= 1;
          continue;
        }
        const override = readOverrides.current.get(n.id);
        if (override !== undefined && override !== n.isRead) {
          unread += override ? -1 : 1;
          visible.push({ ...n, isRead: override });
        } else {
          visible.push(n);
        }
      }
      commit(visible, unread);
    },
    [commit]
  );

  const load = useCallback(async () => {
    const startedAt = version.current;
    try {
      const res = await fetch('/api/portal/notifications', { cache: 'no-store' });
      if (res.status === 401) return; // the layout's session check redirects
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      if (startedAt !== version.current) return; // superseded by a local change
      applyServer(data.notifications, data.unreadCount);
      setStatus('ready');
    } catch {
      setStatus((s) => (s === 'ready' ? s : 'error'));
    }
  }, [applyServer]);

  const broadcast = useCallback(() => {
    try {
      channel.current?.postMessage({ type: 'changed' });
    } catch {
      // channel closed — other tabs will catch up on focus/poll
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

    if (typeof BroadcastChannel !== 'undefined') {
      channel.current = new BroadcastChannel(CHANNEL_NAME);
      channel.current.onmessage = () => {
        version.current += 1;
        load();
      };
    }

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', onVisible);
      document.removeEventListener('visibilitychange', onVisible);
      channel.current?.close();
      channel.current = null;
    };
  }, [load]);

  const afterMutation = useCallback(async () => {
    version.current += 1;
    broadcast();
    await load();
  }, [broadcast, load]);

  const restore = useCallback(
    async (ids: string[]) => {
      version.current += 1;
      ids.forEach((id) => hidden.current.delete(id));
      try {
        const res = await fetch('/api/portal/notifications/restore', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ids }),
        });
        if (!res.ok) throw new Error();
      } catch {
        toast.error("Couldn't restore. Please try again.");
      }
      await afterMutation();
    },
    [afterMutation]
  );

  const setRead = useCallback(
    async (id: string, isRead: boolean) => {
      const current = itemsRef.current.find((n) => n.id === id);
      if (!current || current.isRead === isRead) return;
      version.current += 1;
      readOverrides.current.set(id, isRead);
      commit(
        itemsRef.current.map((n) => (n.id === id ? { ...n, isRead } : n)),
        unreadRef.current + (isRead ? -1 : 1)
      );
      let ok = false;
      try {
        const res = await fetch(`/api/portal/notifications/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ isRead }),
        });
        ok = res.ok;
      } catch {
        ok = false;
      }
      readOverrides.current.delete(id);
      if (!ok) toast.error("Couldn't update the notification.");
      await afterMutation();
    },
    [afterMutation, commit]
  );

  const remove = useCallback(
    async (id: string) => {
      const target = itemsRef.current.find((n) => n.id === id);
      if (!target) return;
      version.current += 1;
      hidden.current.add(id);
      commit(
        itemsRef.current.filter((n) => n.id !== id),
        unreadRef.current - (target.isRead ? 0 : 1)
      );
      let ok = false;
      try {
        const res = await fetch(`/api/portal/notifications/${id}`, { method: 'DELETE' });
        ok = res.ok;
      } catch {
        ok = false;
      }
      if (!ok) {
        hidden.current.delete(id);
        toast.error("Couldn't delete the notification. Please try again.");
      } else {
        toast('Notification deleted', {
          action: { label: 'Undo', onClick: () => void restore([id]) },
          duration: 6000,
        });
      }
      await afterMutation();
    },
    [afterMutation, commit, restore]
  );

  const markAllRead = useCallback(async () => {
    const unreadIds = itemsRef.current.filter((n) => !n.isRead).map((n) => n.id);
    version.current += 1;
    unreadIds.forEach((id) => readOverrides.current.set(id, true));
    commit(
      itemsRef.current.map((n) => ({ ...n, isRead: true })),
      0
    );
    let ok = false;
    try {
      const res = await fetch('/api/portal/notifications/read-all', { method: 'POST' });
      ok = res.ok;
    } catch {
      ok = false;
    }
    unreadIds.forEach((id) => readOverrides.current.delete(id));
    if (!ok) toast.error("Couldn't mark notifications as read.");
    await afterMutation();
  }, [afterMutation, commit]);

  const clearAll = useCallback(async () => {
    const visibleIds = itemsRef.current.map((n) => n.id);
    if (visibleIds.length === 0) return;
    version.current += 1;
    visibleIds.forEach((id) => hidden.current.add(id));
    commit([], unreadRef.current - itemsRef.current.filter((n) => !n.isRead).length);
    let clearedIds: string[] | null = null;
    try {
      const res = await fetch('/api/portal/notifications', { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.ok) clearedIds = data.ids as string[];
    } catch {
      clearedIds = null;
    }
    if (!clearedIds) {
      visibleIds.forEach((id) => hidden.current.delete(id));
      toast.error("Couldn't clear notifications. Please try again.");
    } else {
      const ids = clearedIds;
      ids.forEach((id) => hidden.current.add(id));
      toast('Notifications cleared', {
        action: { label: 'Undo', onClick: () => void restore(ids) },
        duration: 6000,
      });
    }
    await afterMutation();
  }, [afterMutation, commit, restore]);

  return { items, unreadCount, status, reload: load, setRead, remove, markAllRead, clearAll };
}

