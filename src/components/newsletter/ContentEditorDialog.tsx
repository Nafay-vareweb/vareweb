'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { NewsletterContent } from '@/components/newsletter/types';

// Shared editor for one email's content — used for a welcome-series day and
// for an ongoing-cadence issue. `extra` renders issue-only fields (topic,
// ready toggle) between the subject and the body.

export function ContentEditorDialog({
  open,
  onOpenChange,
  title,
  description,
  initial,
  saving,
  onSave,
  headerExtra,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  initial: NewsletterContent;
  saving: boolean;
  onSave: (content: NewsletterContent) => void;
  /** Issue-only fields (topic, ready toggle) rendered above the content form. */
  headerExtra?: React.ReactNode;
}) {
  const [draft, setDraft] = useState<NewsletterContent>(initial);

  useEffect(() => {
    // Resets the draft to the current target's content whenever the dialog
    // opens (same pattern as BannerEditorDialog) — not "deriving" state,
    // since `initial` only changes when a different day/issue is opened.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (open) setDraft(initial);
  }, [open, initial]);

  const dirty = JSON.stringify(draft) !== JSON.stringify(initial);
  const valid = draft.subject.trim() && draft.heading.trim() && draft.body.trim();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        {headerExtra}

        <div className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-xs text-muted-foreground">Subject line</span>
            <Input value={draft.subject} onChange={(e) => setDraft({ ...draft, subject: e.target.value })} maxLength={200} />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-muted-foreground">Preview text (optional)</span>
            <Input value={draft.preheader} onChange={(e) => setDraft({ ...draft, preheader: e.target.value })} maxLength={200} />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-muted-foreground">Heading</span>
            <Input value={draft.heading} onChange={(e) => setDraft({ ...draft, heading: e.target.value })} maxLength={200} />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-muted-foreground">
              Body — blank line = new paragraph, lines starting with "- " = a list, **bold** for emphasis
            </span>
            <Textarea value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} rows={10} maxLength={10_000} />
          </label>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs text-muted-foreground">Button label (optional)</span>
              <Input value={draft.ctaLabel} onChange={(e) => setDraft({ ...draft, ctaLabel: e.target.value })} maxLength={60} />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs text-muted-foreground">Button link (optional)</span>
              <Input value={draft.ctaUrl} onChange={(e) => setDraft({ ...draft, ctaUrl: e.target.value })} maxLength={500} placeholder="https://vareweb.com/..." />
            </label>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={() => onSave(draft)} disabled={saving || !valid || !dirty}>
            {saving && <Loader2 className="size-3.5 animate-spin" />} Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
