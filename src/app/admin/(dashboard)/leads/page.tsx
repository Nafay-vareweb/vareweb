'use client';

import { Suspense } from 'react';
import { LeadsWorkspace } from '@/components/leads/LeadsWorkspace';

export default function AdminLeadsPage() {
  return (
    <Suspense fallback={null}>
      <LeadsWorkspace mode="admin" />
    </Suspense>
  );
}
