import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Browse VareWeb\'s portfolio of award-winning web design, branding, and digital marketing projects across multiple industries.',
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
