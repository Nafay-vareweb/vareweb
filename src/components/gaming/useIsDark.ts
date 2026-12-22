'use client';

import { useSyncExternalStore } from 'react';

// Follows the site theme (next-themes puts `dark` on <html>) without waiting for
// the theme provider, so WebGL scenes can switch day/night the moment it changes.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

const getSnapshot = () => document.documentElement.classList.contains('dark');
const getServerSnapshot = () => false;

export function useIsDark() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
