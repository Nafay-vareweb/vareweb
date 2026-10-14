'use client';

import { useCallback, useSyncExternalStore } from 'react';

// Per-viewer UI preferences in localStorage (sidebar collapsed, dashboard
// range). useSyncExternalStore renders the server value during SSR and
// hydration, then switches to the stored value — no hydration mismatch and
// no setState-in-effect. Storage can be unavailable (private mode, blocked
// site data); every access is guarded and falls back to `null`.

const EVENT = 'console:storage';

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function useStoredValue(key: string): [string | null, (value: string) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null
  );
  const set = useCallback(
    (next: string) => {
      try {
        window.localStorage.setItem(key, next);
      } catch {
        // non-fatal: the preference just won't persist
      }
      window.dispatchEvent(new Event(EVENT));
    },
    [key]
  );
  return [value, set];
}

const noopSubscribe = () => () => {};

/** False during SSR/hydration, true once running in the browser. */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}
