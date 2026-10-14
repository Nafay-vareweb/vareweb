'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import PromoBannerVisual from '@/components/PromoBannerVisual';
import { PROMO_BANNER_PRESETS, PROMO_BANNER_THEME_OPTIONS, type PromoBannerThemeId } from '@/lib/promoBannerThemes';
import { fromDatetimeLocalValue, toDatetimeLocalValue } from '@/lib/format';
import { selectClassName } from '@/components/leads/leadUi';
import type { PromoBannerRow } from '@/components/promo/types';

interface FormState {
  theme: PromoBannerThemeId;
  title: string;
  message: string;
  emoji: string;
  colorFrom: string;
  colorTo: string;
  ctaText: string;
  ctaLink: string;
  isActive: boolean;
  startDate: string;
  endDate: string;
  priority: string;
}

function emptyForm(): FormState {
  const preset = PROMO_BANNER_PRESETS.CUSTOM;
  return {
    theme: 'CUSTOM',
    title: '',
    message: '',
    emoji: preset.emoji,
    colorFrom: preset.colorFrom,
    colorTo: preset.colorTo,
    ctaText: '',
    ctaLink: '',
    isActive: true,
    startDate: '',
    endDate: '',
    priority: '0',
  };
}

function formFrom(b: PromoBannerRow): FormState {
  return {
    theme: b.theme,
    title: b.title,
    message: b.message,
    emoji: b.emoji,
    colorFrom: b.colorFrom,
    colorTo: b.colorTo,
    ctaText: b.ctaText ?? '',
    ctaLink: b.ctaLink ?? '',
    isActive: b.isActive,
    startDate: toDatetimeLocalValue(b.startDate),
    endDate: toDatetimeLocalValue(b.endDate),
    priority: String(b.priority),
  };
}

export function BannerEditorDialog({
  open,
  onOpenChange,
  banner,
  apiBase,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  banner: PromoBannerRow | null;
  apiBase: string;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setForm(banner ? formFrom(banner) : emptyForm());
      setError(null);
    }
  }, [open, banner]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }));

  const applyTheme = (theme: PromoBannerThemeId) => {
    const preset = PROMO_BANNER_PRESETS[theme];
    setForm((f) => ({ ...f, theme, emoji: preset.emoji, colorFrom: preset.colorFrom, colorTo: preset.colorTo }));
  };

  const save = async () => {
    if (!form.title.trim() || !form.message.trim() || !form.emoji.trim()) {
      setError('Title, message and emoji are required.');
      return;
    }
    if (form.ctaText.trim() && !form.ctaLink.trim()) {
      setError('Add a link for the button, or clear the button text.');
      return;
    }
    setSaving(true);
    setError(null);
    const payload = {
      theme: form.theme,
      title: form.title.trim(),
      message: form.message.trim(),
      emoji: form.emoji.trim(),
      colorFrom: form.colorFrom.trim(),
      colorTo: form.colorTo.trim(),
      ctaText: form.ctaText.trim() || null,
      ctaLink: form.ctaLink.trim() || null,
      isActive: form.isActive,
      startDate: fromDatetimeLocalValue(form.startDate),
      endDate: fromDatetimeLocalValue(form.endDate),
      priority: Number(form.priority) || 0,
    };
    try {
      const res = await fetch(banner ? `${apiBase}/${banner.id}` : apiBase, {
        method: banner ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Could not save the banner.');
      toast.success(banner ? 'Banner updated' : 'Banner created', data.warning ? { description: data.warning } : undefined);
      onSaved();
      onOpenChange(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the banner.');
    } finally {
      setSaving(false);
    }
  };

  const tzName = typeof window !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : '';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{banner ? 'Edit banner' : 'New manual banner'}</DialogTitle>
          <DialogDescription>
            {banner?.source === 'AUTO'
              ? 'This campaign was scheduled automatically. Once you save changes, the scheduler won’t overwrite it.'
              : 'Manual banners run exactly when you schedule them.'}
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-hidden rounded-lg border">
          <div className="bg-muted/60 px-3 py-1.5 text-[11px] font-medium text-muted-foreground">Preview</div>
          <PromoBannerVisual
            banner={{
              title: form.title || 'Your headline',
              message: form.message || 'Your promotional message goes here.',
              emoji: form.emoji || '✨',
              colorFrom: form.colorFrom,
              colorTo: form.colorTo,
              ctaText: form.ctaText || null,
              ctaLink: form.ctaLink || null,
            }}
          />
        </div>

        <div className="grid gap-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_88px]">
            <div className="space-y-1.5">
              <Label htmlFor="banner-theme" className="text-xs text-muted-foreground">Theme</Label>
              <select id="banner-theme" value={form.theme} onChange={(e) => applyTheme(e.target.value as PromoBannerThemeId)} className={selectClassName('h-9 w-full')}>
                {PROMO_BANNER_THEME_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.emoji} {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="banner-emoji" className="text-xs text-muted-foreground">Emoji</Label>
              <Input id="banner-emoji" className="text-center text-lg" value={form.emoji} maxLength={16} onChange={(e) => set('emoji', e.target.value)} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="banner-title" className="text-xs text-muted-foreground">Headline</Label>
            <Input id="banner-title" value={form.title} maxLength={120} onChange={(e) => set('title', e.target.value)} placeholder="Is your site ready for Black Friday?" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="banner-message" className="text-xs text-muted-foreground">Message</Label>
            <Textarea id="banner-message" value={form.message} maxLength={300} rows={2} onChange={(e) => set('message', e.target.value)} placeholder="One short sentence." />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="banner-cta-text" className="text-xs text-muted-foreground">Button text (optional)</Label>
              <Input id="banner-cta-text" value={form.ctaText} maxLength={40} onChange={(e) => set('ctaText', e.target.value)} placeholder="Book a call" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="banner-cta-link" className="text-xs text-muted-foreground">Button link</Label>
              <Input id="banner-cta-link" value={form.ctaLink} onChange={(e) => set('ctaLink', e.target.value)} placeholder="/contact or tel:+14694666031" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="banner-start" className="text-xs text-muted-foreground">Starts</Label>
              <Input id="banner-start" type="datetime-local" value={form.startDate} onChange={(e) => set('startDate', e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="banner-end" className="text-xs text-muted-foreground">Ends</Label>
              <Input id="banner-end" type="datetime-local" value={form.endDate} onChange={(e) => set('endDate', e.target.value)} />
            </div>
          </div>
          <p className="-mt-2 text-[11px] text-muted-foreground">
            Times are in your time zone ({tzName}). Leave both empty to run until you switch it off. The banner appears and expires on its own — nobody needs to be online.
          </p>

          <details className="rounded-lg border px-3 py-2">
            <summary className="cursor-pointer select-none text-sm font-medium">Colors & priority</summary>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(['colorFrom', 'colorTo'] as const).map((key) => (
                <div key={key} className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">{key === 'colorFrom' ? 'Gradient start' : 'Gradient end'}</Label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={form[key]} onChange={(e) => set(key, e.target.value)} className="size-9 cursor-pointer rounded border" aria-label={key === 'colorFrom' ? 'Gradient start color' : 'Gradient end color'} />
                    <Input value={form[key]} onChange={(e) => set(key, e.target.value)} />
                  </div>
                </div>
              ))}
              <div className="space-y-1.5">
                <Label htmlFor="banner-priority" className="text-xs text-muted-foreground">Priority</Label>
                <Input id="banner-priority" type="number" min={-100} max={100} value={form.priority} onChange={(e) => set('priority', e.target.value)} />
              </div>
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground">Priority only matters when campaigns overlap and the overlap rule is “Highest priority first”.</p>
          </details>

          <label className="flex items-center gap-2.5">
            <Switch checked={form.isActive} onCheckedChange={(v) => set('isActive', v)} />
            <span className="text-sm">Active</span>
            <span className="text-xs text-muted-foreground">— paused banners never show</span>
          </label>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={save} disabled={saving}>
            {saving ? 'Saving…' : banner ? 'Save changes' : 'Create banner'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
