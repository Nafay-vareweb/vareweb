import type { Metadata } from 'next';
import { BRAND_IMAGES } from '@/lib/brandImages';

export const metadata: Metadata = {
  title: { absolute: 'Free Website Mockup Design | Vareweb - See Your Site Before You Pay' },
  description:
    'Request a free custom website mockup from Vareweb. Tell us about your project and get a tailored design concept within 48 hours. Zero commitment required.',
  alternates: {
    canonical: 'https://vareweb.com/mockup',
  },
  openGraph: {
    title: 'Free Website Mockup Design | Vareweb',
    description:
      'Get a free website mockup design from Vareweb. Share your vision and receive a tailored concept in 48 hours. No commitment.',
    url: 'https://vareweb.com/mockup',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
    images: [
      {
        url: BRAND_IMAGES.ogImage,
        width: 1200,
        height: 630,
        alt: 'Free Website Mockup - Vareweb',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Website Mockup Design | Vareweb',
    description:
      'Request a free custom website mockup from Vareweb. Get a tailored design concept in 48 hours.',
  },
};

export default function MockupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
