import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Newsletter',
  description:
    'Subscribe to the VareWeb newsletter for the latest digital trends, exclusive offers, and expert insights on web design and marketing.',
};

export default function NewsletterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
