'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AuthorRow {
  id: string;
  name: string;
  avatarUrl: string | null;
  email: string | null;
}

export default function AuthorsListPage() {
  const [authors, setAuthors] = useState<AuthorRow[] | null>(null);

  const load = () => {
    fetch('/api/admin/authors')
      .then((res) => res.json())
      .then((data) => setAuthors(data.ok ? data.authors : []));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete author "${name}"? Their posts keep their content but lose the author link.`)) return;
    await fetch(`/api/admin/authors/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Authors</h1>
          <p className="text-sm text-muted-foreground mt-1">{authors?.length ?? '—'} authors</p>
        </div>
        <Button asChild>
          <Link href="/admin/authors/new">
            <Plus className="w-4 h-4 mr-1.5" /> New Author
          </Link>
        </Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {authors?.map((author) => (
          <div key={author.id} className="rounded-xl border bg-background p-4 flex items-start gap-3">
            {author.avatarUrl ? (
              <img src={author.avatarUrl} alt="" className="w-12 h-12 rounded-full object-cover border flex-shrink-0" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-muted flex-shrink-0" />
            )}
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{author.name}</p>
              {author.email && <p className="text-xs text-muted-foreground truncate">{author.email}</p>}
              <div className="flex items-center gap-1 mt-2">
                <Link href={`/admin/authors/${author.id}/edit`} className="p-1.5 rounded hover:bg-muted text-muted-foreground" aria-label="Edit">
                  <Pencil className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={() => handleDelete(author.id, author.name)}
                  className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-destructive"
                  aria-label="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {authors?.length === 0 && <p className="text-sm text-muted-foreground text-center py-10">No authors yet.</p>}
    </div>
  );
}
