'use client';

import { useRef, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { ImageBlock } from '@/lib/blocks/types';
import { Input } from '@/components/ui/input';

interface Props {
  block: ImageBlock;
  onChange: (block: ImageBlock) => void;
  uploadEndpoint?: string;
}

export default function ImageBlockEditor({ block, onChange, uploadEndpoint = '/api/admin/upload' }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('kind', 'content');
      const res = await fetch(uploadEndpoint, { method: 'POST', body: form });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || 'Upload failed');
      onChange({ ...block, src: data.url, alt: block.alt || file.name.replace(/\.[^.]+$/, '') });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      {block.src ? (
        <div className="relative rounded-lg overflow-hidden border">
          <img src={block.src} alt={block.alt} className="w-full max-h-64 object-cover" />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="flex flex-col items-center justify-center gap-2 w-full h-32 rounded-lg border-2 border-dashed border-muted-foreground/30 text-muted-foreground hover:border-vare-purple hover:text-vare-purple transition-colors text-sm disabled:opacity-50"
        >
          <ImageIcon className="w-6 h-6" />
          {uploading ? 'Uploading…' : 'Click to upload an image'}
        </button>
      )}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = '';
        }}
      />
      {block.src && (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="text-xs text-vare-purple font-medium hover:underline disabled:opacity-50"
        >
          {uploading ? 'Uploading…' : 'Replace image'}
        </button>
      )}
      {error && <p className="text-xs text-destructive">{error}</p>}
      <Input
        placeholder="Alt text (for accessibility & SEO)"
        value={block.alt}
        onChange={(e) => onChange({ ...block, alt: e.target.value })}
        className="text-xs"
      />
      <Input
        placeholder="Caption (optional)"
        value={block.caption ?? ''}
        onChange={(e) => onChange({ ...block, caption: e.target.value })}
        className="text-xs"
      />
    </div>
  );
}
