import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join the VareWeb team. Explore open positions in web design, development, digital marketing, and more. Remote-friendly opportunities.',
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
