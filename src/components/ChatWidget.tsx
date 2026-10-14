'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';

// The admin dashboard (/admin/*), employee portal (/portal/*) and client
// portal (/client-portal/*) are internal/private tools, not public-facing
// pages — the GoHighLevel chat widget has no reason to appear there.
export default function ChatWidget() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin') || pathname?.startsWith('/portal') || pathname?.startsWith('/client-portal')) {
    return null;
  }

  return (
    <Script
      src="https://widgets.leadconnectorhq.com/loader.js"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-widget-id="69baf7cf88f7833fffd22a37"
      strategy="lazyOnload"
    />
  );
}
