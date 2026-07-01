import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Transparent Pricing — Web Design, SEO & Branding Packages | VareWeb',
  description:
    'Clear, upfront pricing for web design, eCommerce, logo design, SEO, mobile apps, and more. No hidden fees. Custom quotes available. Dallas digital agency VareWeb.',
  alternates: {
    canonical: 'https://vareweb.com/pricing',
  },
  openGraph: {
    title: 'Transparent Pricing — Web Design & Digital Services | VareWeb',
    description:
      'Affordable packages for web design, SEO, branding, eCommerce, and more. Compare plans and get a custom quote from VareWeb.',
    url: 'https://vareweb.com/pricing',
    type: 'website',
    locale: 'en_US',
    siteName: 'VareWeb',
    images: [
      {
        url: '/vareweb-logo.png',
        width: 1200,
        height: 630,
        alt: 'VareWeb Service Pricing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Transparent Pricing — Web Design & Digital Services | VareWeb',
    description:
      'Clear pricing for web design, SEO, branding, and eCommerce. No hidden fees. Get a custom quote from VareWeb.',
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
