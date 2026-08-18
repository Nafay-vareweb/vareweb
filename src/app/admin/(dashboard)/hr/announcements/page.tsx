'use client';

import { useEffect, useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

interface Announcement {
  id: string;
  title: string;
  body: string;
  createdAt: string;
}

export default function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[] | null>(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    fetch('/api/admin/hr/announcements')
      .then((r) => r.json())
      .then((data) => setAnnouncements(data.ok ? data.announcements : []));
  };

  useEffect(() => {
    load();
  }, []);

  const handlePost = async () => {
    if (!title.trim() || !body.trim()) {
      setError('Title and body are both required.');
      return;
    }
    setPosting(true);
    setError(null);
    const res = await fetch('/api/admin/hr/announcements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, body }),
    });
    const data = await res.json();
    setPosting(false);
    if (!data.ok) {
      setError(data.error || 'Could not post announcement.');
      return;
    }
    setTitle('');
    setBody('');
    load();
  };

  const handleDelete = async (id: string, t: string) => {
    if (!window.confirm(`Delete "${t}"? This removes it from every employee's portal.`)) return;
    await fetch(`/api/admin/hr/announcements/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Announcements</h1>
        <p className="text-sm text-muted-foreground mt-1">Posted here goes out to every employee's portal.</p>
      </div>

      <div className="rounded-xl border bg-background p-5 space-y-3">
        <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <Textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="What's the update?" rows={4} />
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button onClick={handlePost} disabled={posting}>
          {posting ? 'Posting…' : 'Post Announcement'}
        </Button>
      </div>

      <div className="rounded-xl border bg-background divide-y">
        {!announcements ? (
          <p className="text-center text-sm text-muted-foreground py-10">Loading…</p>
        ) : announcements.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground py-10">No announcements yet.</p>
        ) : (
          announcements.map((a) => (
            <div key={a.id} className="p-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium text-sm">{a.title}</p>
                <p className="text-sm text-muted-foreground mt-1 whitespace-pre-wrap">{a.body}</p>
                <p className="text-xs text-muted-foreground mt-2">{new Date(a.createdAt).toLocaleString()}</p>
              </div>
              <button
                onClick={() => handleDelete(a.id, a.title)}
                className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-destructive flex-shrink-0"
                aria-label="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
