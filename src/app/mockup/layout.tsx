import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Website Mockup Design | VareWeb — See Your Site Before You Pay',
  description:
    'Request a free custom website mockup from VareWeb. Tell us about your project and get a tailored design concept within 48 hours. Zero commitment required.',
  alternates: {
    canonical: 'https://vareweb.com/mockup',
  },
  openGraph: {
    title: 'Free Website Mockup Design | VareWeb',
    description:
      'Get a free website mockup design from VareWeb. Share your vision and receive a tailored concept in 48 hours. No commitment.',
    url: 'https://vareweb.com/mockup',
    type: 'website',
    locale: 'en_US',
    siteName: 'VareWeb',
    images: [
      {
        url: '/vareweb-logo.png',
        width: 1200,
        height: 630,
        alt: 'Free Website Mockup — VareWeb',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Website Mockup Design | VareWeb',
    description:
      'Request a free custom website mockup from VareWeb. Get a tailored design concept in 48 hours.',
  },
};

export default function MockupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
