'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import AuthorForm, { type AuthorFormValue } from '@/components/admin/AuthorForm';

export default function EditAuthorPage() {
  const params = useParams<{ id: string }>();
  const [value, setValue] = useState<AuthorFormValue | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`/api/admin/authors/${params.id}`)
      .then(async (res) => {
        const data = await res.json();
        if (!data.ok) {
          setNotFound(true);
          return;
        }
        const a = data.author;
        setValue({
          id: a.id,
          name: a.name,
          avatarUrl: a.avatarUrl ?? '',
          bio: a.bio ?? '',
          email: a.email ?? '',
          linkedin: a.linkedin ?? '',
          twitter: a.twitter ?? '',
          website: a.website ?? '',
          github: a.github ?? '',
          googleScholarUrl: a.googleScholarUrl ?? '',
        });
      })
      .catch(() => setNotFound(true));
  }, [params.id]);

  if (notFound) return <p className="text-sm text-muted-foreground">Author not found.</p>;
  if (!value) return <p className="text-sm text-muted-foreground">Loading…</p>;
  return <AuthorForm initial={value} />;
}
