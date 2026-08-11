'use client';

import AuthorForm from '@/components/admin/AuthorForm';

export default function NewAuthorPage() {
  return (
    <AuthorForm
      initial={{
        name: '',
        avatarUrl: '',
        bio: '',
        email: '',
        linkedin: '',
        twitter: '',
        website: '',
        github: '',
        googleScholarUrl: '',
      }}
    />
  );
}
