import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Transparent pricing for web design, development, SEO, and digital marketing services. Get a custom quote from VareWeb.',
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
