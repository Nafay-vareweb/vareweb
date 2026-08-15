'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';

// The employee portal (/portal/*) is an internal tool, not a public-facing
// page — the GoHighLevel chat widget has no reason to appear there.
export default function ChatWidget() {
  const pathname = usePathname();

  if (pathname?.startsWith('/portal')) {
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
