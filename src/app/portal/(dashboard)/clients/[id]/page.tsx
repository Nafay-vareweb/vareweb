'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone, FileImage, FileVideo, FileText, File as FileIcon, UploadCloud, Download } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ClientProjectForm, EMPTY_CLIENT_PROJECT_FORM, projectToFormState } from '@/components/ClientProjectForm';
import { ClientWebsiteForm, EMPTY_WEBSITE_FORM, websiteFormToState } from '@/components/ClientWebsiteForm';
import { ClientPagesManager } from '@/components/ClientPagesManager';
import { ClientCredentialsManager } from '@/components/ClientCredentialsManager';
import { UpdateThread, type UpdateWithReplies } from '@/components/UpdateThread';
import { projectStatusLabel, projectStatusColor } from '@/lib/clientProjectFields';

interface ClientDetail {
  id: string;
  name: string;
  email: string;
  companyName: string | null;
  phone: string | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  project: any;
  updates: UpdateWithReplies[];
  files: {
    id: string;
    fileName: string;
    fileUrl: string;
    fileKind: 'IMAGE' | 'VIDEO' | 'DOCUMENT' | 'OTHER';
    fileSize: number;
    uploadedByType: 'CLIENT' | 'ADMIN' | 'EMPLOYEE';
    uploadedByName: string;
    createdAt: string;
  }[];
}

const KIND_ICON: Record<string, typeof FileIcon> = { IMAGE: FileImage, VIDEO: FileVideo, DOCUMENT: FileText, OTHER: FileIcon };

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function PortalClientDetailPage() {
  const params = useParams<{ id: string }>();
  const [client, setClient] = useState<ClientDetail | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [forbidden, setForbidden] = useState(false);

  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState<string | null>(null);

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const load = () => {
    fetch(`/api/portal/clients/${params.id}`)
      .then((r) => {
        if (r.status === 403) setForbidden(true);
        return r.json();
      })
      .then((data) => {
        if (!data.ok) return setNotFound(true);
        setClient(data.client);
      })
      .catch(() => setNotFound(true));
  };

  useEffect(load, [params.id]);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setPosting(true);
    setPostError(null);
    const res = await fetch(`/api/portal/clients/${params.id}/updates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, message }),
    });
    const data = await res.json();
    setPosting(false);
    if (!data.ok) {
      setPostError(data.error || 'Could not post update.');
      return;
    }
    setTitle('');
    setMessage('');
    load();
  };

  const handleUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    setUploadError(null);
    for (const file of Array.from(fileList)) {
      const body = new FormData();
      body.append('file', file);
      const res = await fetch(`/api/portal/clients/${params.id}/files`, { method: 'POST', body });
      const data = await res.json();
      if (!data.ok) setUploadError(data.error || `Could not upload "${file.name}".`);
    }
    setUploading(false);
    load();
  };

  if (forbidden) return <p className="text-sm text-muted-foreground">You don&apos;t have access to this.</p>;
  if (notFound) return <p className="text-sm text-muted-foreground">Client not found.</p>;
  if (!client) return <p className="text-sm text-muted-foreground">Loading…</p>;

  return (
    <div className="space-y-6 max-w-3xl">
      <Link href="/portal/clients" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Clients
      </Link>

      <div className="rounded-xl border bg-background p-5">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold">{client.name}</h1>
          {client.project && (
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${projectStatusColor(client.project.status)}`}>
              {projectStatusLabel(client.project.status)}
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-0.5">{client.companyName || 'No company set'}</p>
        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {client.email}</span>
          {client.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {client.phone}</span>}
        </div>
      </div>

      <div className="rounded-xl border bg-background p-5 space-y-3">
        <h2 className="text-sm font-semibold">Post an Update</h2>
        <form onSubmit={handlePost} className="space-y-3">
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title, e.g. 'Homepage design ready for review'" required />
          <Textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What's been done..." required />
          {postError && <p className="text-sm text-destructive">{postError}</p>}
          <Button type="submit" disabled={posting}>{posting ? 'Posting…' : 'Post Update'}</Button>
        </form>
      </div>

      <div>
        <h2 className="text-sm font-semibold mb-3">Update History</h2>
        {client.updates.length === 0 ? (
          <div className="rounded-xl border bg-background p-8 text-center">
            <p className="text-sm text-muted-foreground">No updates posted yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {client.updates.map((u) => (
              <UpdateThread key={u.id} update={u} replyApiBase={`/api/portal/clients/${client.id}/updates/${u.id}/reply`} onReplied={load} />
            ))}
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Files</h2>
          {client.files.length > 0 && (
            <a
              href={`/api/portal/clients/${client.id}/files/download-zip`}
              download
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-muted hover:bg-muted/70"
            >
              <Download className="w-3.5 h-3.5" /> Download All (.zip)
            </a>
          )}
        </div>
        <label className="rounded-xl border-2 border-dashed bg-background p-8 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-vare-purple/40 transition-colors text-center">
          <UploadCloud className="w-6 h-6 text-muted-foreground" />
          <p className="text-sm font-medium">{uploading ? 'Uploading…' : 'Upload a deliverable for this client'}</p>
          <p className="text-xs text-muted-foreground">Images, videos, and documents</p>
          <input type="file" multiple className="hidden" disabled={uploading} onChange={(e) => handleUpload(e.target.files)} />
        </label>
        {uploadError && <p className="text-sm text-destructive">{uploadError}</p>}

        <div className="rounded-xl border bg-background divide-y">
          {client.files.length === 0 ? (
            <p className="px-5 py-8 text-sm text-muted-foreground text-center">No files yet.</p>
          ) : (
            client.files.map((f) => {
              const Icon = KIND_ICON[f.fileKind];
              return (
                <a key={f.id} href={f.fileUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-3 flex items-center gap-3 hover:bg-muted/30">
                  <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-muted-foreground flex-shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{f.fileName}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatSize(f.fileSize)} · {f.uploadedByType === 'CLIENT' ? 'Client' : f.uploadedByName} · {new Date(f.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </a>
              );
            })
          )}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold mb-3">Pages</h2>
        <ClientPagesManager
          pagesApiBase={`/api/portal/clients/${client.id}/pages`}
          filesApiBase={`/api/portal/clients/${client.id}/files`}
          canEdit={false}
        />
      </div>

      <div>
        <h2 className="text-sm font-semibold mb-3">Website Form</h2>
        <ClientWebsiteForm form={websiteFormToState(client.project ?? EMPTY_WEBSITE_FORM)} readOnly />
      </div>

      <div>
        <h2 className="text-sm font-semibold mb-3">Project Details</h2>
        <ClientProjectForm form={projectToFormState(client.project ?? EMPTY_CLIENT_PROJECT_FORM)} readOnly status={client.project?.status} />
      </div>

      <div>
        <h2 className="text-sm font-semibold mb-3">Access &amp; Logins</h2>
        <ClientCredentialsManager apiBase={`/api/portal/clients/${client.id}/credentials`} role="EMPLOYEE" />
      </div>
    </div>
  );
}
