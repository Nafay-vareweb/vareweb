'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, FileStack, History, FolderOpen, Check } from 'lucide-react';
import { PROJECT_STATUSES, projectStatusIndex } from '@/lib/clientProjectFields';

// This page (and every other page directly under client-portal/(dashboard))
// always renders inside AccessibleModeProvider (see the layout) — no
// client-portal page is ever shared with the compact admin/employee views,
// so styling here is hardcoded to the big/black/high-contrast treatment
// rather than branching on useAccessibleMode() like the shared form
// components (ClientProjectForm etc.) have to.

interface Client {
  id: string;
  name: string;
  companyName: string | null;
  email: string;
}

interface Project {
  status: string;
  updatedAt: string;
}

interface PageRow {
  id: string;
  name: string;
  sections: { content: string | null }[];
}

interface Update {
  id: string;
  title: string;
  message: string;
  actorName: string;
  createdAt: string;
}

interface FileRow {
  id: string;
  fileName: string;
  createdAt: string;
}

function ProjectStatusStepper({ status }: { status: string }) {
  const currentIndex = projectStatusIndex(status);
  return (
    <div className="overflow-x-auto pb-1">
      <div className="flex items-center min-w-max">
        {PROJECT_STATUSES.map((s, i) => {
          const done = i < currentIndex;
          const current = i === currentIndex;
          return (
            <div key={s.id} className="flex items-center">
              <div className="flex flex-col items-center gap-2 w-28">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 font-bold text-sm flex-shrink-0 ${
                    done
                      ? 'bg-vare-purple border-vare-purple text-white'
                      : current
                        ? 'bg-white dark:bg-black border-vare-purple text-vare-purple ring-4 ring-vare-purple/20'
                        : 'bg-white dark:bg-black border-black/30 dark:border-white/30 text-black dark:text-white'
                  }`}
                >
                  {done ? <Check className="w-5 h-5" /> : i + 1}
                </div>
                <p className={`text-[11px] font-bold text-center leading-tight ${current ? 'text-vare-purple' : 'text-black dark:text-white'}`}>
                  {s.label}
                </p>
              </div>
              {i < PROJECT_STATUSES.length - 1 && (
                <div className={`h-0.5 w-8 -mt-6 flex-shrink-0 ${done ? 'bg-vare-purple' : 'bg-black/20 dark:bg-white/20'}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ClientPortalOverviewPage() {
  const [client, setClient] = useState<Client | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [pages, setPages] = useState<PageRow[] | null>(null);
  const [updates, setUpdates] = useState<Update[] | null>(null);
  const [files, setFiles] = useState<FileRow[] | null>(null);

  useEffect(() => {
    fetch('/api/client-portal/auth/me').then((r) => r.json()).then((d) => d.ok && setClient(d.client));
    fetch('/api/client-portal/project').then((r) => r.json()).then((d) => d.ok && setProject(d.project));
    fetch('/api/client-portal/pages').then((r) => r.json()).then((d) => d.ok && setPages(d.pages));
    fetch('/api/client-portal/updates').then((r) => r.json()).then((d) => d.ok && setUpdates(d.updates.slice(0, 3)));
    fetch('/api/client-portal/files').then((r) => r.json()).then((d) => d.ok && setFiles(d.files.slice(0, 5)));
  }, []);

  const noPagesYet = pages && pages.length === 0;
  const pagesMissingContent = pages ? pages.filter((p) => !p.sections.some((s) => s.content)).length : 0;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-black text-black dark:text-white">Welcome{client ? `, ${client.name}` : ''}</h1>
        <p className="text-lg text-black dark:text-white mt-1">
          {client?.companyName || client?.email || '—'}
        </p>
      </div>

      <div className="rounded-xl border-2 border-black dark:border-white bg-background p-5">
        <h2 className="text-lg font-bold text-black dark:text-white mb-5">Project Status</h2>
        {project && <ProjectStatusStepper status={project.status} />}
        {noPagesYet && (
          <div className="mt-5 flex items-center justify-between gap-3 rounded-lg bg-amber-50 dark:bg-amber-500/10 border-2 border-amber-400 dark:border-amber-500/40 px-4 py-3">
            <p className="text-base font-semibold text-amber-900 dark:text-amber-400">
              You haven&apos;t added any pages yet — start with Home so our team knows what content to expect.
            </p>
            <Link href="/client-portal/pages" className="text-sm font-bold text-amber-900 dark:text-amber-400 flex items-center gap-1 flex-shrink-0">
              Add Pages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
        {!noPagesYet && pagesMissingContent > 0 && (
          <div className="mt-5 flex items-center justify-between gap-3 rounded-lg bg-amber-50 dark:bg-amber-500/10 border-2 border-amber-400 dark:border-amber-500/40 px-4 py-3">
            <p className="text-base font-semibold text-amber-900 dark:text-amber-400">
              {pagesMissingContent} page{pagesMissingContent === 1 ? '' : 's'} still need{pagesMissingContent === 1 ? 's' : ''} content.
            </p>
            <Link href="/client-portal/pages" className="text-sm font-bold text-amber-900 dark:text-amber-400 flex items-center gap-1 flex-shrink-0">
              Finish them <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link href="/client-portal/pages" className="rounded-xl border-2 border-black dark:border-white bg-background p-5 hover:border-vare-purple transition-colors">
          <FileStack className="w-7 h-7 text-vare-purple mb-2" />
          <p className="text-lg font-bold text-black dark:text-white">Pages</p>
          <p className="text-sm text-black dark:text-white mt-0.5">{pages?.length ?? 0} pages added</p>
        </Link>
        <Link href="/client-portal/updates" className="rounded-xl border-2 border-black dark:border-white bg-background p-5 hover:border-vare-purple transition-colors">
          <History className="w-7 h-7 text-vare-purple mb-2" />
          <p className="text-lg font-bold text-black dark:text-white">Updates</p>
          <p className="text-sm text-black dark:text-white mt-0.5">{updates?.length ?? 0} recent</p>
        </Link>
        <Link href="/client-portal/files" className="rounded-xl border-2 border-black dark:border-white bg-background p-5 hover:border-vare-purple transition-colors">
          <FolderOpen className="w-7 h-7 text-vare-purple mb-2" />
          <p className="text-lg font-bold text-black dark:text-white">Extra Files</p>
          <p className="text-sm text-black dark:text-white mt-0.5">{files?.length ?? 0} recent</p>
        </Link>
      </div>

      <div className="rounded-xl border-2 border-black dark:border-white bg-background">
        <div className="px-5 py-4 border-b-2 border-black dark:border-white flex items-center justify-between">
          <h2 className="font-bold text-lg text-black dark:text-white">Latest Updates</h2>
          <Link href="/client-portal/updates" className="text-sm text-vare-purple font-bold">View all</Link>
        </div>
        <div className="divide-y-2 divide-black/10 dark:divide-white/10">
          {!updates ? (
            <p className="px-5 py-8 text-base text-black dark:text-white text-center">Loading…</p>
          ) : updates.length === 0 ? (
            <p className="px-5 py-8 text-base text-black dark:text-white text-center">No updates yet — check back soon.</p>
          ) : (
            updates.map((u) => (
              <div key={u.id} className="px-5 py-3">
                <div className="flex items-center justify-between">
                  <p className="text-base font-bold text-black dark:text-white">{u.title}</p>
                  <p className="text-sm text-black dark:text-white">{new Date(u.createdAt).toLocaleDateString()}</p>
                </div>
                <p className="text-base text-black dark:text-white mt-0.5 line-clamp-2">{u.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
