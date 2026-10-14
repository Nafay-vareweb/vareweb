'use client';

import { useId, useState } from 'react';
import { ImageIcon, Loader2, Trash2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export interface FeaturedImageValue {
  featuredImage: string;
  featuredImageAlt: string;
  featuredImageDecorative: boolean;
  featuredImageWidth: number | null;
  featuredImageHeight: number | null;
}

const ALT_MAX = 500;

/**
 * Featured image picker for the admin and portal blog editors. The preview
 * shows the WHOLE image (object-contain) so authors see exactly what the
 * post page shows; ALT text doubles as the visible caption under the image.
 */
export function FeaturedImageField({
  value,
  onChange,
  uploadEndpoint,
}: {
  value: FeaturedImageValue;
  onChange: (patch: Partial<FeaturedImageValue>) => void;
  uploadEndpoint: string;
}) {
  const id = useId();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('kind', 'featured');
      const res = await fetch(uploadEndpoint, { method: 'POST', body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Upload failed.');
      onChange({
        featuredImage: data.url,
        featuredImageWidth: typeof data.width === 'number' ? data.width : null,
        featuredImageHeight: typeof data.height === 'number' ? data.height : null,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const missingAlt = Boolean(value.featuredImage) && !value.featuredImageDecorative && !value.featuredImageAlt.trim();

  return (
    <div className="space-y-3 rounded-xl border bg-background p-4">
      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Featured Image</p>

      {value.featuredImage ? (
        <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-lg border bg-muted">
          <img src={value.featuredImage} alt="" className="h-full w-full object-contain" />
        </div>
      ) : (
        <div className="flex aspect-video w-full items-center justify-center rounded-lg border-2 border-dashed text-muted-foreground">
          <ImageIcon className="h-6 w-6" />
        </div>
      )}
      {value.featuredImage && value.featuredImageWidth && value.featuredImageHeight && (
        <p className="text-[10px] text-muted-foreground">
          {value.featuredImageWidth} × {value.featuredImageHeight}px · shown uncropped on the post page
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <label
          htmlFor={`${id}-file`}
          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-xs font-medium hover:bg-muted aria-disabled:pointer-events-none aria-disabled:opacity-50"
          aria-disabled={uploading}
        >
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
          {uploading ? 'Uploading…' : value.featuredImage ? 'Replace image' : 'Upload image'}
        </label>
        <input
          id={`${id}-file`}
          type="file"
          accept="image/*"
          disabled={uploading}
          className="sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) upload(f);
            e.target.value = '';
          }}
        />
        {value.featuredImage && (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="h-8 text-xs text-muted-foreground"
            onClick={() => onChange({ featuredImage: '', featuredImageWidth: null, featuredImageHeight: null })}
          >
            <Trash2 className="h-3.5 w-3.5" /> Remove
          </Button>
        )}
      </div>
      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}

      <div className="space-y-1.5 border-t pt-3">
        <label htmlFor={`${id}-alt`} className="text-xs text-muted-foreground">
          Image description (ALT text)
        </label>
        <Textarea
          id={`${id}-alt`}
          value={value.featuredImageAlt}
          maxLength={ALT_MAX}
          rows={3}
          disabled={value.featuredImageDecorative}
          onChange={(e) => onChange({ featuredImageAlt: e.target.value })}
          placeholder="e.g. Laptop showing a Shopify store dashboard next to Etsy and Amazon logos"
          className="text-xs"
          aria-describedby={`${id}-alt-help`}
        />
        <p id={`${id}-alt-help`} className="text-[10px] leading-relaxed text-muted-foreground">
          Describe what the image shows for screen-reader users and search engines. It also appears as a caption under the image on the post.{' '}
          <span className="tabular-nums">
            {value.featuredImageAlt.length}/{ALT_MAX}
          </span>
        </p>
        {missingAlt && <p className="text-[10px] text-amber-700 dark:text-amber-400">Add a description — the post title is used as a fallback until you do.</p>}
        <label className="flex items-start gap-2 pt-1 text-xs">
          <input
            type="checkbox"
            checked={value.featuredImageDecorative}
            onChange={(e) => onChange({ featuredImageDecorative: e.target.checked })}
            className="mt-0.5"
          />
          <span>
            Decorative only
            <span className="block text-[10px] text-muted-foreground">Hidden from screen readers, no caption. Use only if the image adds no information.</span>
          </span>
        </label>
      </div>
    </div>
  );
}
