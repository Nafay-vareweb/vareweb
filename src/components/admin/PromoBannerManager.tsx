'use client';

import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Trash2, Pencil, X } from 'lucide-react';
import { PROMO_BANNER_THEME_OPTIONS, PROMO_BANNER_PRESETS, type PromoBannerThemeId } from '@/lib/promoBannerThemes';
import PromoBannerVisual from '@/components/PromoBannerVisual';

interface PromoBanner {
  id: string;
  theme: PromoBannerThemeId;
  title: string;
  message: string;
  emoji: string;
  colorFrom: string;
  colorTo: string;
  ctaText: string | null;
  ctaLink: string | null;
  isActive: boolean;
  startDate: string | null;
  endDate: string | null;
  priority: number;
  createdByName: string;
  createdAt: string;
}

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
  startDate: string; // datetime-local value, '' = unset
  endDate: string;
  priority: string;
}

const EMPTY_FORM: FormState = {
  theme: 'CUSTOM',
  title: '',
  message: '',
  emoji: PROMO_BANNER_PRESETS.CUSTOM.emoji,
  colorFrom: PROMO_BANNER_PRESETS.CUSTOM.colorFrom,
  colorTo: PROMO_BANNER_PRESETS.CUSTOM.colorTo,
  ctaText: '',
  ctaLink: '',
  isActive: true,
  startDate: '',
  endDate: '',
  priority: '0',
};

function toDatetimeLocal(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function fromDatetimeLocal(value: string): string | null {
  if (!value) return null;
  return new Date(value).toISOString();
}

// Mirrors the server's own eligibility check (src/lib/server/promoBannerConflict.ts
// and /api/promo-banner) — only one banner can ever be live this way at once,
// which is what the server-side create/update block enforces.
function isLiveNow(b: Pick<PromoBanner, 'isActive' | 'startDate' | 'endDate'>): boolean {
  if (!b.isActive) return false;
  const now = Date.now();
  if (b.startDate && new Date(b.startDate).getTime() > now) return false;
  if (b.endDate && new Date(b.endDate).getTime() < now) return false;
  return true;
}

function bannerStatus(b: Pick<PromoBanner, 'isActive' | 'startDate' | 'endDate'>): { label: string; className: string } {
  if (!b.isActive) return { label: 'Inactive', className: 'bg-muted text-muted-foreground' };
  if (b.startDate && new Date(b.startDate).getTime() > Date.now()) {
    return { label: 'Scheduled', className: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400' };
  }
  if (b.endDate && new Date(b.endDate).getTime() < Date.now()) {
    return { label: 'Ended', className: 'bg-muted text-muted-foreground' };
  }
  return { label: 'Live now', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400' };
}

export default function PromoBannerManager({ apiBase }: { apiBase: string }) {
  const [banners, setBanners] = useState<PromoBanner[] | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    fetch(apiBase)
      .then((r) => r.json())
      .then((data) => setBanners(data.ok ? data.banners : []))
      .catch(() => setBanners([]));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyTheme = (theme: PromoBannerThemeId) => {
    const preset = PROMO_BANNER_PRESETS[theme];
    setForm((f) => ({ ...f, theme, emoji: preset.emoji, colorFrom: preset.colorFrom, colorTo: preset.colorTo }));
  };

  const startEdit = (b: PromoBanner) => {
    setEditingId(b.id);
    setForm({
      theme: b.theme,
      title: b.title,
      message: b.message,
      emoji: b.emoji,
      colorFrom: b.colorFrom,
      colorTo: b.colorTo,
      ctaText: b.ctaText ?? '',
      ctaLink: b.ctaLink ?? '',
      isActive: b.isActive,
      startDate: toDatetimeLocal(b.startDate),
      endDate: toDatetimeLocal(b.endDate),
      priority: String(b.priority),
    });
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
  };

  const handleSave = async () => {
    if (!form.title.trim() || !form.message.trim() || !form.emoji.trim()) {
      setError('Theme, title, message, and emoji are all required.');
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
      startDate: fromDatetimeLocal(form.startDate),
      endDate: fromDatetimeLocal(form.endDate),
      priority: Number(form.priority) || 0,
    };

    const res = await fetch(editingId ? `${apiBase}/${editingId}` : apiBase, {
      method: editingId ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setSaving(false);
    if (!data.ok) {
      setError(data.error || 'Could not save banner.');
      return;
    }
    cancelEdit();
    load();
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete "${title}"? This removes it from the live site immediately if it's active.`)) return;
    await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
    if (editingId === id) cancelEdit();
    load();
  };

  const liveBanner = banners?.find(isLiveNow) ?? null;

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Promo Banners</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Only one banner can be live on the site at a time. To run a new one, end or deactivate the current one first — or just set its own end date and the next one can pick up right after.
        </p>
      </div>

      <div className={`rounded-xl border p-4 flex items-center gap-3 ${liveBanner ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20' : 'bg-muted/40'}`}>
        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${liveBanner ? 'bg-emerald-500 animate-pulse' : 'bg-muted-foreground/40'}`} />
        {liveBanner ? (
          <p className="text-sm">
            <span className="font-semibold">{liveBanner.emoji} {liveBanner.title}</span>{' '}
            <span className="text-muted-foreground">is live on the site right now.</span>
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">No banner is currently live on the site.</p>
        )}
      </div>

      {/* Live preview */}
      <div className="rounded-xl border overflow-hidden">
        <div className="px-4 py-2 bg-muted/50 text-xs font-medium text-muted-foreground">Live preview</div>
        <PromoBannerVisual
          banner={{
            title: form.title || 'Your headline',
            message: form.message || 'Your promo message goes here.',
            emoji: form.emoji || '✨',
            colorFrom: form.colorFrom,
            colorTo: form.colorTo,
            ctaText: form.ctaText || null,
            ctaLink: form.ctaLink || null,
          }}
        />
      </div>

      {/* Form */}
      <div className="rounded-xl border bg-background p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">{editingId ? 'Edit Banner' : 'New Banner'}</h2>
          {editingId && (
            <button onClick={cancelEdit} className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
              <X className="w-3.5 h-3.5" /> Cancel edit
            </button>
          )}
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Theme</Label>
          <Select value={form.theme} onValueChange={(v) => applyTheme(v as PromoBannerThemeId)}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PROMO_BANNER_THEME_OPTIONS.map((opt) => (
                <SelectItem key={opt.id} value={opt.id}>
                  {opt.emoji} {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-[11px] text-muted-foreground">Picking a theme resets emoji and colors below to its preset — tweak them after if you like.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Title</Label>
            <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="Boo-tiful Savings" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Emoji</Label>
            <Input className="w-20 text-center text-lg" value={form.emoji} onChange={(e) => setForm((f) => ({ ...f, emoji: e.target.value }))} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Priority</Label>
            <Input className="w-20" type="number" value={form.priority} onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value }))} />
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground -mt-2">
          Priority only matters as a tie-breaker — normally you&apos;ll never need to touch it, since only one banner can be live at a time (see the notice above). It only comes into play if two banners are ever scheduled to overlapping windows; the higher number wins.
        </p>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Message</Label>
          <Textarea value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} rows={2} placeholder="20% off all Shopify builds this week." />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Color From</Label>
            <div className="flex items-center gap-2">
              <input type="color" value={form.colorFrom} onChange={(e) => setForm((f) => ({ ...f, colorFrom: e.target.value }))} className="w-9 h-9 rounded border cursor-pointer" />
              <Input value={form.colorFrom} onChange={(e) => setForm((f) => ({ ...f, colorFrom: e.target.value }))} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Color To</Label>
            <div className="flex items-center gap-2">
              <input type="color" value={form.colorTo} onChange={(e) => setForm((f) => ({ ...f, colorTo: e.target.value }))} className="w-9 h-9 rounded border cursor-pointer" />
              <Input value={form.colorTo} onChange={(e) => setForm((f) => ({ ...f, colorTo: e.target.value }))} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">CTA Text (optional)</Label>
            <Input value={form.ctaText} onChange={(e) => setForm((f) => ({ ...f, ctaText: e.target.value }))} placeholder="Claim Offer" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">CTA Link (optional)</Label>
            <Input value={form.ctaLink} onChange={(e) => setForm((f) => ({ ...f, ctaLink: e.target.value }))} placeholder="/contact" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Starts (optional)</Label>
            <Input type="datetime-local" value={form.startDate} onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Ends (optional)</Label>
            <Input type="datetime-local" value={form.endDate} onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))} />
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground -mt-2">Leave start/end blank for a purely manual banner. If both are set, it auto-activates and auto-expires on schedule.</p>

        <div className="flex items-center gap-2.5 pt-1">
          <Switch checked={form.isActive} onCheckedChange={(v) => setForm((f) => ({ ...f, isActive: v }))} />
          <Label className="text-sm">Active</Label>
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <Button onClick={handleSave} disabled={saving}>
          {saving ? 'Saving…' : editingId ? 'Save Changes' : 'Create Banner'}
        </Button>
      </div>

      {/* List */}
      <div className="rounded-xl border bg-background divide-y">
        {!banners ? (
          <p className="text-center text-sm text-muted-foreground py-10">Loading…</p>
        ) : banners.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground py-10">No banners yet.</p>
        ) : (
          banners.map((b) => {
            const status = bannerStatus(b);
            return (
            <div key={b.id} className="p-4 flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-lg leading-none">{b.emoji}</span>
                  <p className="font-medium text-sm truncate">{b.title}</p>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${status.className}`}>
                    {status.label}
                  </span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wide">{PROMO_BANNER_PRESETS[b.theme]?.label ?? b.theme}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1 truncate">{b.message}</p>
                <p className="text-[11px] text-muted-foreground mt-1.5">
                  {b.startDate || b.endDate
                    ? `${b.startDate ? new Date(b.startDate).toLocaleDateString() : 'Anytime'} → ${b.endDate ? new Date(b.endDate).toLocaleDateString() : 'Ongoing'}`
                    : 'No schedule (manual only)'}
                  {' · '}by {b.createdByName}
                </p>
              </div>
              <button onClick={() => startEdit(b)} className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground flex-shrink-0" aria-label="Edit">
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => handleDelete(b.id, b.title)} className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-destructive flex-shrink-0" aria-label="Delete">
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
