'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone, FileImage, FileVideo, FileText, File as FileIcon, Trash2, UploadCloud, Download } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  ClientProjectForm,
  ClientProjectFormState,
  EMPTY_CLIENT_PROJECT_FORM,
  projectToFormState,
} from '@/components/ClientProjectForm';
import { ClientWebsiteForm, ClientWebsiteFormState, EMPTY_WEBSITE_FORM, websiteFormToState } from '@/components/ClientWebsiteForm';
import { ClientPagesManager } from '@/components/ClientPagesManager';
import { ClientCredentialsManager } from '@/components/ClientCredentialsManager';
import { UpdateThread, type UpdateWithReplies } from '@/components/UpdateThread';
import { projectStatusLabel, projectStatusColor } from '@/lib/clientProjectFields';
import { useEmailField, usePhoneField, validateFields } from '@/hooks/useContactFields';
import { FieldMessage } from '@/components/forms/FieldMessage';

interface ClientDetail {
  id: string;
  name: string;
  email: string;
  companyName: string | null;
  phone: string | null;
  status: 'ACTIVE' | 'INACTIVE';
  adminNote: string | null;
  createdAt: string;
  project: { status: string } | null;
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

const TABS = ['info', 'pages', 'websiteForm', 'project', 'credentials', 'updates', 'files'] as const;
type Tab = (typeof TABS)[number];
const TAB_LABELS: Record<Tab, string> = {
  info: 'Client Info',
  pages: 'Pages',
  websiteForm: 'Website Form',
  project: 'Project Details',
  credentials: 'Access & Logins',
  updates: 'Updates',
  files: 'Files',
};

export default function ClientDetailPage() {
  const params = useParams<{ id: string }>();
  const [client, setClient] = useState<ClientDetail | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [tab, setTab] = useState<Tab>('info');

  const load = () => {
    fetch(`/api/admin/clients/${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        if (!data.ok) return setNotFound(true);
        setClient(data.client);
      })
      .catch(() => setNotFound(true));
  };

  useEffect(load, [params.id]);

  if (notFound) return <p className="text-sm text-muted-foreground">Client not found.</p>;
  if (!client) return <p className="text-sm text-muted-foreground">Loading…</p>;

  return (
    <div className="space-y-6 max-w-3xl">
      <Link href="/admin/clients" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Clients
      </Link>

      <div className="rounded-xl border bg-background p-5">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold">{client.name}</h1>
          <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${client.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
            {client.status.charAt(0) + client.status.slice(1).toLowerCase()}
          </span>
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

      <div className="flex items-center gap-1 overflow-x-auto overflow-y-hidden hide-scrollbar shadow-[inset_0_-1px_0_var(--border)]">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              tab === t ? 'border-vare-purple text-vare-purple' : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {TAB_LABELS[t]}
          </button>
        ))}
      </div>

      {tab === 'info' && <ClientInfoTab client={client} onSaved={load} />}
      {tab === 'pages' && (
        <ClientPagesManager
          pagesApiBase={`/api/admin/clients/${client.id}/pages`}
          filesApiBase={`/api/admin/clients/${client.id}/files`}
          canEdit
          canManageAllFiles
        />
      )}
      {tab === 'websiteForm' && <WebsiteFormTab clientId={client.id} onSaved={load} />}
      {tab === 'project' && <ProjectDetailsTab clientId={client.id} project={client.project} onSaved={load} />}
      {tab === 'credentials' && <ClientCredentialsManager apiBase={`/api/admin/clients/${client.id}/credentials`} role="ADMIN" />}
      {tab === 'updates' && <UpdatesTab clientId={client.id} updates={client.updates} onPosted={load} />}
      {tab === 'files' && <FilesTab clientId={client.id} files={client.files} onChanged={load} />}
    </div>
  );
}

function ClientInfoTab({ client, onSaved }: { client: ClientDetail; onSaved: () => void }) {
  const [form, setForm] = useState({
    name: client.name,
    email: client.email,
    companyName: client.companyName ?? '',
    phone: client.phone ?? '',
    status: client.status,
    adminNote: client.adminNote ?? '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [pwSaving, setPwSaving] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSuccess, setPwSuccess] = useState(false);

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((f) => ({ ...f, [key]: value }));

  // 'ANY': an admin may be recording a client outside the US. US numbers are still normalised.
  const emailField = useEmailField(form.email, (v) => set('email', v), { required: true });
  const phoneField = usePhoneField(form.phone, (v) => set('phone', v), { region: 'ANY' });

  const handleSave = async () => {
    if (!validateFields(emailField, phoneField)) {
      setError('Please fix the highlighted fields.');
      return;
    }
    setSaving(true);
    setError(null);
    setSuccess(false);
    const res = await fetch(`/api/admin/clients/${client.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setSaving(false);
    if (!data.ok) {
      setError(data.error || 'Could not save changes.');
      return;
    }
    setSuccess(true);
    onSaved();
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError(null);
    setPwSuccess(false);
    setPwSaving(true);
    const res = await fetch(`/api/admin/clients/${client.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: newPassword }),
    });
    const data = await res.json();
    setPwSaving(false);
    if (!data.ok) {
      setPwError(data.error || 'Could not reset password.');
      return;
    }
    setNewPassword('');
    setPwSuccess(true);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border bg-background p-5 space-y-4">
        <h2 className="text-sm font-semibold">Account</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Name</label>
            <Input value={form.name} onChange={(e) => set('name', e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Email</label>
            <Input {...emailField.inputProps} />
            <FieldMessage field={emailField} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Company</label>
            <Input value={form.companyName} onChange={(e) => set('companyName', e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Phone</label>
            <Input {...phoneField.inputProps} placeholder="(214) 234-5678" />
            <FieldMessage field={phoneField} />
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Account Status</label>
          <select
            value={form.status}
            onChange={(e) => set('status', e.target.value as 'ACTIVE' | 'INACTIVE')}
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Internal Note (not visible to client)</label>
          <Textarea rows={2} value={form.adminNote} onChange={(e) => set('adminNote', e.target.value)} />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        {success && <p className="text-sm text-emerald-600">Saved.</p>}
        <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</Button>
      </div>

      <form onSubmit={handleResetPassword} className="rounded-xl border bg-background p-5 space-y-3">
        <h2 className="text-sm font-semibold">Reset Password</h2>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">New Password</label>
          <Input type="text" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} minLength={8} required />
        </div>
        {pwError && <p className="text-sm text-destructive">{pwError}</p>}
        {pwSuccess && <p className="text-sm text-emerald-600">Password reset — share the new password with the client.</p>}
        <Button type="submit" variant="outline" disabled={pwSaving}>{pwSaving ? 'Resetting…' : 'Reset Password'}</Button>
      </form>
    </div>
  );
}

function WebsiteFormTab({ clientId, onSaved }: { clientId: string; onSaved: () => void }) {
  const [form, setForm] = useState<ClientWebsiteFormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch(`/api/admin/clients/${clientId}`)
      .then((r) => r.json())
      .then((data) => data.ok && setForm(websiteFormToState(data.client.project ?? EMPTY_WEBSITE_FORM)));
  }, [clientId]);

  const handleSave = async () => {
    if (!form) return;
    setSaving(true);
    setError(null);
    setSuccess(false);
    const res = await fetch(`/api/admin/clients/${clientId}/project`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setSaving(false);
    if (!data.ok) {
      setError(data.error || 'Could not save changes.');
      return;
    }
    setSuccess(true);
    onSaved();
  };

  if (!form) return <p className="text-sm text-muted-foreground">Loading…</p>;

  return (
    <div className="space-y-4">
      <ClientWebsiteForm form={form} onChange={setForm} />
      {error && <p className="text-sm text-destructive">{error}</p>}
      {success && <p className="text-sm text-emerald-600">Saved.</p>}
      <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</Button>
    </div>
  );
}

function ProjectDetailsTab({
  clientId,
  project,
  onSaved,
}: {
  clientId: string;
  project: { status: string } | null;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<ClientProjectFormState | null>(null);
  const [status, setStatus] = useState(project?.status ?? 'DISCOVERY');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch(`/api/admin/clients/${clientId}`)
      .then((r) => r.json())
      .then((data) => {
        if (!data.ok) return;
        setForm(projectToFormState(data.client.project ?? EMPTY_CLIENT_PROJECT_FORM));
        setStatus(data.client.project?.status ?? 'DISCOVERY');
      });
  }, [clientId]);

  const handleSave = async () => {
    if (!form) return;
    setSaving(true);
    setError(null);
    setSuccess(false);
    const res = await fetch(`/api/admin/clients/${clientId}/project`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, status }),
    });
    const data = await res.json();
    setSaving(false);
    if (!data.ok) {
      setError(data.error || 'Could not save changes.');
      return;
    }
    setSuccess(true);
    onSaved();
  };

  if (!form) return <p className="text-sm text-muted-foreground">Loading…</p>;

  return (
    <div className="space-y-4">
      <ClientProjectForm form={form} onChange={setForm} status={status} onStatusChange={setStatus} statusEditable />
      {error && <p className="text-sm text-destructive">{error}</p>}
      {success && <p className="text-sm text-emerald-600">Saved.</p>}
      <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</Button>
    </div>
  );
}

function UpdatesTab({
  clientId,
  updates,
  onPosted,
}: {
  clientId: string;
  updates: ClientDetail['updates'];
  onPosted: () => void;
}) {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setPosting(true);
    setError(null);
    const res = await fetch(`/api/admin/clients/${clientId}/updates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, message }),
    });
    const data = await res.json();
    setPosting(false);
    if (!data.ok) {
      setError(data.error || 'Could not post update.');
      return;
    }
    setTitle('');
    setMessage('');
    onPosted();
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handlePost} className="rounded-xl border bg-background p-5 space-y-3">
        <h2 className="text-sm font-semibold">Post an Update</h2>
        <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title, e.g. 'Homepage design ready for review'" required />
        <Textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What's been done..." required />
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={posting}>{posting ? 'Posting…' : 'Post Update'}</Button>
      </form>

      {updates.length === 0 ? (
        <div className="rounded-xl border bg-background p-8 text-center">
          <p className="text-sm text-muted-foreground">No updates posted yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {updates.map((u) => (
            <UpdateThread key={u.id} update={u} replyApiBase={`/api/admin/clients/${clientId}/updates/${u.id}/reply`} onReplied={onPosted} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilesTab({
  clientId,
  files,
  onChanged,
}: {
  clientId: string;
  files: ClientDetail['files'];
  onChanged: () => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    setError(null);
    for (const file of Array.from(fileList)) {
      const body = new FormData();
      body.append('file', file);
      const res = await fetch(`/api/admin/clients/${clientId}/files`, { method: 'POST', body });
      const data = await res.json();
      if (!data.ok) setError(data.error || `Could not upload "${file.name}".`);
    }
    setUploading(false);
    onChanged();
  };

  const handleDelete = async (fileId: string, name: string) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    await fetch(`/api/admin/clients/${clientId}/files/${fileId}`, { method: 'DELETE' });
    onChanged();
  };

  return (
    <div className="space-y-4">
      {files.length > 0 && (
        <div className="flex justify-end">
          <a
            href={`/api/admin/clients/${clientId}/files/download-zip`}
            download
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-muted hover:bg-muted/70"
          >
            <Download className="w-3.5 h-3.5" /> Download All (.zip)
          </a>
        </div>
      )}
      <label className="rounded-xl border-2 border-dashed bg-background p-8 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-vare-purple/40 transition-colors text-center">
        <UploadCloud className="w-6 h-6 text-muted-foreground" />
        <p className="text-sm font-medium">{uploading ? 'Uploading…' : 'Upload a deliverable for this client'}</p>
        <p className="text-xs text-muted-foreground">Images, videos, and documents — 8MB / 100MB / 25MB max respectively</p>
        <input type="file" multiple className="hidden" disabled={uploading} onChange={(e) => handleUpload(e.target.files)} />
      </label>
      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="rounded-xl border bg-background divide-y">
        {files.length === 0 ? (
          <p className="px-5 py-8 text-sm text-muted-foreground text-center">No files yet.</p>
        ) : (
          files.map((f) => {
            const Icon = KIND_ICON[f.fileKind];
            return (
              <div key={f.id} className="px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-muted-foreground flex-shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <a href={f.fileUrl} target="_blank" rel="noopener noreferrer" className="min-w-0 flex-1 hover:underline">
                  <p className="text-sm font-medium truncate">{f.fileName}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatSize(f.fileSize)} · {f.uploadedByType === 'CLIENT' ? 'Client' : f.uploadedByName} · {new Date(f.createdAt).toLocaleDateString()}
                  </p>
                </a>
                <button
                  onClick={() => handleDelete(f.id, f.fileName)}
                  className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-destructive flex-shrink-0"
                  aria-label="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
