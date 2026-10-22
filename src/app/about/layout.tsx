import type { Metadata } from 'next';
import { BRAND_IMAGES } from '@/lib/brandImages';

export const metadata: Metadata = {
  title: { absolute: 'About Us - Award-Winning Digital Agency | Vareweb Dallas, TX' },
  description:
    'Meet Vareweb - a Dallas-based digital agency with 200+ projects delivered, 98% client satisfaction, and clients in 15+ countries. Learn our story, values, and mission.',
  alternates: {
    canonical: 'https://vareweb.com/about',
  },
  openGraph: {
    title: 'About Vareweb - Award-Winning Digital Agency in Dallas, TX',
    description:
      'Dallas-based digital agency delivering creative branding, stunning websites, SEO, and automation. 200+ projects, 98% satisfaction, 15+ countries served.',
    url: 'https://vareweb.com/about',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
    images: [
      {
        url: BRAND_IMAGES.ogImage,
        width: 1200,
        height: 630,
        alt: 'About Vareweb - Premium Digital Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Vareweb - Award-Winning Digital Agency in Dallas, TX',
    description:
      'Dallas digital agency with 200+ projects, 98% client satisfaction, and global reach across 15+ countries.',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
