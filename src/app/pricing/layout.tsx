import type { Metadata } from 'next';
import { BRAND_IMAGES } from '@/lib/brandImages';

export const metadata: Metadata = {
  title: { absolute: 'Transparent Pricing - Web Design, SEO & Branding Packages | Vareweb' },
  description:
    'Clear, upfront pricing for web design, eCommerce, logo design, SEO, mobile apps, and more. No hidden fees. Custom quotes available. Dallas digital agency Vareweb.',
  alternates: {
    canonical: 'https://vareweb.com/pricing',
  },
  openGraph: {
    title: 'Transparent Pricing - Web Design & Digital Services | Vareweb',
    description:
      'Affordable packages for web design, SEO, branding, eCommerce, and more. Compare plans and get a custom quote from Vareweb.',
    url: 'https://vareweb.com/pricing',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
    images: [
      {
        url: BRAND_IMAGES.ogImage,
        width: 1200,
        height: 630,
        alt: 'Vareweb Service Pricing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Transparent Pricing - Web Design & Digital Services | Vareweb',
    description:
      'Clear pricing for web design, SEO, branding, and eCommerce. No hidden fees. Get a custom quote from Vareweb.',
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
