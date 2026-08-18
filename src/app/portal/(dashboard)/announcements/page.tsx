'use client';

import { useEffect, useState } from 'react';
import { Megaphone } from 'lucide-react';

interface Announcement {
  id: string;
  title: string;
  body: string;
  createdAt: string;
}

export default function PortalAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[] | null>(null);

  useEffect(() => {
    fetch('/api/portal/announcements')
      .then((r) => r.json())
      .then((data) => setAnnouncements(data.ok ? data.announcements : []));
  }, []);

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Announcements</h1>
        <p className="text-sm text-muted-foreground mt-1">Company-wide updates from admin.</p>
      </div>

      {!announcements ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : announcements.length === 0 ? (
        <div className="rounded-xl border bg-background p-10 text-center">
          <Megaphone className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">No announcements yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {announcements.map((a) => (
            <div key={a.id} className="rounded-xl border bg-background p-5">
              <p className="font-semibold">{a.title}</p>
              <p className="text-sm text-muted-foreground mt-1.5 whitespace-pre-wrap">{a.body}</p>
              <p className="text-xs text-muted-foreground mt-3">{new Date(a.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
