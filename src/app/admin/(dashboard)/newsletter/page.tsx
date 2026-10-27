import NewsletterManager from '@/components/admin/NewsletterManager';

export default function AdminNewsletterPage() {
  return <NewsletterManager apiBase="/api/admin/newsletter" />;
}
