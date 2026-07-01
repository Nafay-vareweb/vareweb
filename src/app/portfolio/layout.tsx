import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio — Web Design & Branding Case Studies | VareWeb',
  description:
    'Browse VareWeb\'s portfolio of award-winning web design, branding, mobile app, SEO, and eCommerce projects. Real results for real businesses across multiple industries.',
  alternates: {
    canonical: 'https://vareweb.com/portfolio',
  },
  openGraph: {
    title: 'Portfolio — Web Design & Branding Case Studies | VareWeb',
    description:
      'Award-winning web design, SEO, branding, and eCommerce case studies from VareWeb. See our work and results.',
    url: 'https://vareweb.com/portfolio',
    type: 'website',
    locale: 'en_US',
    siteName: 'VareWeb',
    images: [
      {
        url: '/vareweb-logo.png',
        width: 1200,
        height: 630,
        alt: 'VareWeb Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio — Web Design & Branding Case Studies | VareWeb',
    description:
      'See VareWeb\'s award-winning work in web design, SEO, branding, and eCommerce across multiple industries.',
  },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
