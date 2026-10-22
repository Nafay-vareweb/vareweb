import type { Metadata } from 'next';
import { BRAND_IMAGES } from '@/lib/brandImages';

export const metadata: Metadata = {
  title: { absolute: 'Newsletter - Digital Growth Insights from Vareweb' },
  description:
    'Subscribe to the Vareweb newsletter. Get expert tips on web design, SEO, branding, and digital marketing delivered to your inbox. No spam, unsubscribe anytime.',
  alternates: {
    canonical: 'https://vareweb.com/newsletter',
  },
  openGraph: {
    title: 'Vareweb Newsletter - Digital Growth Insights',
    description:
      'Expert web design, SEO, and digital marketing insights from Vareweb - delivered straight to your inbox.',
    url: 'https://vareweb.com/newsletter',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
    images: [
      {
        url: BRAND_IMAGES.ogImage,
        width: 1200,
        height: 630,
        alt: 'Vareweb Newsletter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vareweb Newsletter - Digital Growth Insights',
    description:
      'Subscribe to Vareweb\'s newsletter for expert tips on web design, SEO, and digital marketing.',
  },
};

export default function NewsletterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
