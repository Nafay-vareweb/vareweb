import type { Metadata } from 'next';
import { BRAND_IMAGES } from '@/lib/brandImages';

export const metadata: Metadata = {
  title: { absolute: 'Web Design & Digital Services | Vareweb - Dallas, TX' },
  description:
    'Explore Vareweb\'s full suite of digital services: custom web design, responsive design, UI/UX, SEO, eCommerce, mobile apps, brand identity, GHL automation, and more.',
  alternates: {
    canonical: 'https://vareweb.com/services',
  },
  openGraph: {
    title: 'Web Design & Digital Services | Vareweb Dallas',
    description:
      'Custom web design, SEO, eCommerce, mobile apps, branding, and automation - all under one roof at Vareweb, Dallas, TX.',
    url: 'https://vareweb.com/services',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
    images: [
      {
        url: BRAND_IMAGES.ogImage,
        width: 1200,
        height: 630,
        alt: 'Vareweb Digital Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Design & Digital Services | Vareweb Dallas',
    description:
      'Custom web design, SEO, eCommerce, mobile apps, branding, and GoHighLevel automation services from Vareweb.',
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
