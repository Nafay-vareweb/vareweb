'use client';

import { useEffect, useState } from 'react';
import { FileImage, FileVideo, FileText, File as FileIcon, Trash2, UploadCloud, Download } from 'lucide-react';

interface FileRow {
  id: string;
  fileName: string;
  fileUrl: string;
  fileKind: 'IMAGE' | 'VIDEO' | 'DOCUMENT' | 'OTHER';
  fileSize: number;
  uploadedByType: 'CLIENT' | 'ADMIN' | 'EMPLOYEE';
  uploadedByName: string;
  createdAt: string;
}

const KIND_ICON: Record<FileRow['fileKind'], typeof FileIcon> = {
  IMAGE: FileImage,
  VIDEO: FileVideo,
  DOCUMENT: FileText,
  OTHER: FileIcon,
};

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ClientPortalFilesPage() {
  const [files, setFiles] = useState<FileRow[] | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    fetch('/api/client-portal/files').then((r) => r.json()).then((d) => d.ok && setFiles(d.files));
  };

  useEffect(load, []);

  const handleUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    setError(null);
    for (const file of Array.from(fileList)) {
      const body = new FormData();
      body.append('file', file);
      const res = await fetch('/api/client-portal/files', { method: 'POST', body });
      const data = await res.json();
      if (!data.ok) setError(data.error || `Could not upload "${file.name}".`);
    }
    setUploading(false);
    load();
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    await fetch(`/api/client-portal/files/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl font-black text-black dark:text-white">Extra Files</h1>
          <p className="text-lg text-black dark:text-white mt-1">
            Anything that doesn&apos;t belong to a specific page's section — brand assets, documents, or extras. Deliverables from our team show up here too.
          </p>
        </div>
        {files && files.length > 0 && (
          <a
            href="/api/client-portal/files/download-zip"
            download
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-bold border-2 border-black dark:border-white text-black dark:text-white hover:bg-muted flex-shrink-0"
          >
            <Download className="w-4 h-4" /> Download All (.zip)
          </a>
        )}
      </div>

      <label className="rounded-xl border-2 border-dashed border-black dark:border-white bg-background p-8 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-vare-purple transition-colors text-center">
        <UploadCloud className="w-8 h-8 text-black dark:text-white" />
        <p className="text-lg font-bold text-black dark:text-white">{uploading ? 'Uploading…' : 'Click to upload, or drag files here'}</p>
        <p className="text-sm text-black dark:text-white">Images, videos, and documents (including .zip archives) — 8MB / 100MB / 25MB max respectively</p>
        <input
          type="file"
          multiple
          className="hidden"
          disabled={uploading}
          onChange={(e) => handleUpload(e.target.files)}
        />
      </label>
      {error && <p className="text-base text-destructive">{error}</p>}

      <div className="rounded-xl border-2 border-black dark:border-white bg-background divide-y-2 divide-black/10 dark:divide-white/10">
        {!files ? (
          <p className="px-5 py-8 text-lg text-black dark:text-white text-center">Loading…</p>
        ) : files.length === 0 ? (
          <p className="px-5 py-8 text-lg text-black dark:text-white text-center">No files yet.</p>
        ) : (
          files.map((f) => {
            const Icon = KIND_ICON[f.fileKind];
            const canDelete = f.uploadedByType === 'CLIENT';
            return (
              <div key={f.id} className="px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted border-2 border-black dark:border-white flex items-center justify-center text-black dark:text-white flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <a href={f.fileUrl} target="_blank" rel="noopener noreferrer" className="min-w-0 flex-1 hover:underline">
                  <p className="text-base font-bold text-black dark:text-white truncate">{f.fileName}</p>
                  <p className="text-sm text-black dark:text-white">
                    {formatSize(f.fileSize)} · {f.uploadedByType === 'CLIENT' ? 'You' : f.uploadedByName} · {new Date(f.createdAt).toLocaleDateString()}
                  </p>
                </a>
                {canDelete && (
                  <button
                    onClick={() => handleDelete(f.id, f.fileName)}
                    className="p-2 rounded hover:bg-muted text-black dark:text-white hover:text-destructive flex-shrink-0"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
