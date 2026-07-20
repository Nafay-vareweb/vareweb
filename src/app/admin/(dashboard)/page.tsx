'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Users, Inbox, CheckCircle2, Clock } from 'lucide-react';

interface Stats {
  published: number;
  drafts: number;
  authors: number;
  leads: number;
  recentLeads: { id: string; type: string; name: string | null; email: string | null; createdAt: string }[];
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    (async () => {
      const [postsRes, authorsRes, leadsRes] = await Promise.all([
        fetch('/api/admin/blogs').then((r) => r.json()),
        fetch('/api/admin/authors').then((r) => r.json()),
        fetch('/api/admin/leads').then((r) => r.json()),
      ]);
      const posts = postsRes.ok ? postsRes.posts : [];
      const authors = authorsRes.ok ? authorsRes.authors : [];
      const leads = leadsRes.ok ? leadsRes.leads : [];
      setStats({
        published: posts.filter((p: { status: string }) => p.status === 'PUBLISHED').length,
        drafts: posts.filter((p: { status: string }) => p.status === 'DRAFT').length,
        authors: authors.length,
        leads: leads.length,
        recentLeads: leads.slice(0, 5),
      });
    })();
  }, []);

  const cards = [
    { label: 'Published Posts', value: stats?.published, icon: CheckCircle2, href: '/admin/blogs' },
    { label: 'Drafts', value: stats?.drafts, icon: Clock, href: '/admin/blogs' },
    { label: 'Authors', value: stats?.authors, icon: Users, href: '/admin/authors' },
    { label: 'Leads', value: stats?.leads, icon: Inbox, href: '/admin/leads' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Overview of your blog and incoming leads.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(({ label, value, icon: Icon, href }) => (
          <Link key={label} href={href} className="rounded-xl border bg-background p-5 hover:border-vare-purple/40 transition-colors">
            <Icon className="w-5 h-5 text-vare-purple mb-3" />
            <p className="text-2xl font-bold">{value ?? '—'}</p>
            <p className="text-xs text-muted-foreground mt-1">{label}</p>
          </Link>
        ))}
      </div>
      <div className="rounded-xl border bg-background">
        <div className="px-5 py-4 border-b flex items-center justify-between">
          <h2 className="font-semibold text-sm">Recent Leads</h2>
          <Link href="/admin/leads" className="text-xs text-vare-purple font-medium hover:underline">
            View all
          </Link>
        </div>
        <div className="divide-y">
          {stats?.recentLeads.length ? (
            stats.recentLeads.map((lead) => (
              <div key={lead.id} className="px-5 py-3 flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium">{lead.name || lead.email || 'Unknown'}</p>
                  <p className="text-xs text-muted-foreground">
                    {lead.type} · {new Date(lead.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="px-5 py-8 text-sm text-muted-foreground text-center">No leads yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
