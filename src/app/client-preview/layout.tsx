import type { Metadata } from 'next';

// Unlisted client-facing showcase page — not linked from Navigation/Footer,
// not in sitemap.ts, and explicitly kept out of search indexes here so the
// only way anyone finds it is a direct link being shared.
export const metadata: Metadata = {
  title: { absolute: 'Vareweb — Client Preview' },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function ClientPreviewLayout({ children }: { children: React.ReactNode }) {
  return children;
}
