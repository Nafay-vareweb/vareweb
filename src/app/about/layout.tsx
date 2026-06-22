import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about VareWeb - an award-winning digital agency in Dallas, TX delivering creative branding, stunning websites, and automated growth solutions.',
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
