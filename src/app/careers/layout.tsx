import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers at VareWeb — Join Our Creative Digital Team | Dallas, TX',
  description:
    'Join the VareWeb team. We\'re hiring talented designers, developers, and marketers. Remote-friendly roles at a fast-growing Dallas digital agency. Apply today.',
  alternates: {
    canonical: 'https://vareweb.com/careers',
  },
  openGraph: {
    title: 'Careers at VareWeb — Join Our Creative Digital Team',
    description:
      'Explore open roles in web design, development, SEO, and marketing at VareWeb. Remote-friendly. Dallas-based. Growing fast.',
    url: 'https://vareweb.com/careers',
    type: 'website',
    locale: 'en_US',
    siteName: 'VareWeb',
    images: [
      {
        url: '/vareweb-logo.png',
        width: 1200,
        height: 630,
        alt: 'Careers at VareWeb',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Careers at VareWeb — Join Our Creative Digital Team',
    description:
      'Join VareWeb\'s growing team of designers, developers, and marketers. Remote-friendly roles. Apply now.',
  },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
