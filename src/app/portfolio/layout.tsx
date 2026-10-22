import type { Metadata } from 'next';
import { BRAND_IMAGES } from '@/lib/brandImages';

export const metadata: Metadata = {
  title: { absolute: 'Portfolio - Web Design & Branding Case Studies | Vareweb' },
  description:
    'Browse Vareweb\'s portfolio of award-winning web design, branding, mobile app, SEO, and eCommerce projects. Real results for real businesses across multiple industries.',
  alternates: {
    canonical: 'https://vareweb.com/portfolio',
  },
  openGraph: {
    title: 'Portfolio - Web Design & Branding Case Studies | Vareweb',
    description:
      'Award-winning web design, SEO, branding, and eCommerce case studies from Vareweb. See our work and results.',
    url: 'https://vareweb.com/portfolio',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
    images: [
      {
        url: BRAND_IMAGES.ogImage,
        width: 1200,
        height: 630,
        alt: 'Vareweb Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio - Web Design & Branding Case Studies | Vareweb',
    description:
      'See Vareweb\'s award-winning work in web design, SEO, branding, and eCommerce across multiple industries.',
  },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
