import type { Metadata } from 'next';
import { BRAND_IMAGES } from '@/lib/brandImages';

export const metadata: Metadata = {
  title: { absolute: 'Careers at Vareweb - Join Our Creative Digital Team | Dallas, TX' },
  description:
    'Join the Vareweb team. We\'re hiring talented designers, developers, and marketers. Remote-friendly roles at a fast-growing Dallas digital agency. Apply today.',
  alternates: {
    canonical: 'https://vareweb.com/careers',
  },
  openGraph: {
    title: 'Careers at Vareweb - Join Our Creative Digital Team',
    description:
      'Explore open roles in web design, development, SEO, and marketing at Vareweb. Remote-friendly. Dallas-based. Growing fast.',
    url: 'https://vareweb.com/careers',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
    images: [
      {
        url: BRAND_IMAGES.ogImage,
        width: 1200,
        height: 630,
        alt: 'Careers at Vareweb',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Careers at Vareweb - Join Our Creative Digital Team',
    description:
      'Join Vareweb\'s growing team of designers, developers, and marketers. Remote-friendly roles. Apply now.',
  },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
