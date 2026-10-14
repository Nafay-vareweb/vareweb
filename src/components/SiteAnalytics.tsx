'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import { isInternalPath } from '@/lib/internalRoutes';

const GTM_ID = 'GTM-P4DJ47RJ';
const GA_MEASUREMENT_ID = 'G-148E41YSYR';

// Google Tag Manager + GA4, loaded with next/script after hydration rather
// than as raw <script> tags in <head>. Loading them in <head> let GTM's
// element-visibility trigger stamp data-gtm-vis-* attributes onto headings
// before React hydrated, which React reports as a hydration mismatch. The
// signed-in areas aren't marketing pages, so they get no tags at all.
export default function SiteAnalytics({ vercel }: { vercel: boolean }) {
  const pathname = usePathname();
  if (isInternalPath(pathname)) return null;

  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <Script
        id="gtag-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
      </Script>
      {/* Vercel Analytics only exists on Vercel; elsewhere its script 404s. */}
      {vercel ? <Analytics /> : null}
    </>
  );
}
