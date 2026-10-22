import type { Metadata } from 'next';
import { BRAND_IMAGES } from '@/lib/brandImages';

export const metadata: Metadata = {
  title: { absolute: 'Contact Vareweb - Free Consultation | Dallas Web Design Agency' },
  description:
    'Get in touch with Vareweb for your next web design, SEO, branding, or app project. Free consultations available. Based in Dallas, TX - serving clients worldwide.',
  alternates: {
    canonical: 'https://vareweb.com/contact',
  },
  openGraph: {
    title: 'Contact Vareweb - Free Consultation | Dallas Web Design Agency',
    description:
      'Ready to grow your business online? Contact Vareweb for a free digital strategy consultation. Dallas-based, globally focused.',
    url: 'https://vareweb.com/contact',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vareweb',
    images: [
      {
        url: BRAND_IMAGES.ogImage,
        width: 1200,
        height: 630,
        alt: 'Contact Vareweb',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Vareweb - Free Consultation | Dallas Web Design Agency',
    description:
      'Start your project with a free consultation from Vareweb, Dallas TX. Web design, SEO, branding, and more.',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
