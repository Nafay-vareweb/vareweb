import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore VareWeb\'s full suite of digital services including custom web design, SEO, eCommerce development, branding, and GoHighLevel automation.',
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
