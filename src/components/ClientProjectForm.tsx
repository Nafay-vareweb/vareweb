'use client';

import { Facebook, Instagram, Linkedin, Twitter, Youtube, Link2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { PROJECT_STATUSES, SOCIAL_PLATFORMS, type SocialPlatformId } from '@/lib/clientProjectFields';
import { useAccessibleMode, ACCESSIBLE_FIELD_CLASS } from '@/components/AccessibleModeContext';

// "Project Details" — operational/technical info (domain-adjacent notes,
// timeline, budget, reference links) plus structured social links. This is
// the client-editable half of a client's project (see ClientWebsiteForm.tsx
// for the admin-only-write questionnaire half). Shared by the client
// portal's Project Details page (editable, no status control), the admin
// client detail page (editable, status editable), and the employee portal's
// client detail page (read-only).

export type ClientProjectFormState = {
  existingWebsite: string;
  socialLinks: Partial<Record<SocialPlatformId, string>>;
  referenceWebsites: string;
  timeline: string;
  budgetRange: string;
  additionalNotes: string;
};

export const EMPTY_CLIENT_PROJECT_FORM: ClientProjectFormState = {
  existingWebsite: '',
  socialLinks: {},
  referenceWebsites: '',
  timeline: '',
  budgetRange: '',
  additionalNotes: '',
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function projectToFormState(p: any): ClientProjectFormState {
  if (!p) return EMPTY_CLIENT_PROJECT_FORM;
  return {
    existingWebsite: p.existingWebsite ?? '',
    socialLinks: p.socialLinks && typeof p.socialLinks === 'object' ? p.socialLinks : {},
    referenceWebsites: p.referenceWebsites ?? '',
    timeline: p.timeline ?? '',
    budgetRange: p.budgetRange ?? '',
    additionalNotes: p.additionalNotes ?? '',
  };
}

const SOCIAL_ICONS: Partial<Record<SocialPlatformId, typeof Link2>> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  twitter: Twitter,
  youtube: Youtube,
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  const accessible = useAccessibleMode();
  return (
    <div className={accessible ? 'rounded-xl border-2 border-black dark:border-white bg-background p-5 space-y-3' : 'rounded-xl border bg-background p-5 space-y-3'}>
      <p className={accessible ? 'text-lg font-bold text-black dark:text-white' : 'text-sm font-semibold'}>{label}</p>
      {children}
    </div>
  );
}

function TextValue({ value }: { value: string }) {
  const accessible = useAccessibleMode();
  return (
    <p className={accessible ? 'text-lg text-black dark:text-white whitespace-pre-wrap' : 'text-sm text-muted-foreground whitespace-pre-wrap'}>
      {value || '—'}
    </p>
  );
}

export function ClientProjectForm({
  form,
  onChange,
  readOnly = false,
  status,
  onStatusChange,
  statusEditable = false,
}: {
  form: ClientProjectFormState;
  onChange?: (next: ClientProjectFormState) => void;
  readOnly?: boolean;
  status?: string;
  onStatusChange?: (status: string) => void;
  statusEditable?: boolean;
}) {
  const set = <K extends keyof ClientProjectFormState>(key: K, value: ClientProjectFormState[K]) => {
    if (onChange) onChange({ ...form, [key]: value });
  };

  const setSocial = (platform: SocialPlatformId, url: string) => {
    if (!onChange) return;
    onChange({ ...form, socialLinks: { ...form.socialLinks, [platform]: url } });
  };

  const accessible = useAccessibleMode();

  return (
    <div className="space-y-4">
      {(statusEditable || (readOnly && status)) && (
        <Field label="Project Status">
          {statusEditable && onStatusChange ? (
            <select
              value={status}
              onChange={(e) => onStatusChange(e.target.value)}
              className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
            >
              {PROJECT_STATUSES.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          ) : (
            <p className="text-sm">{PROJECT_STATUSES.find((s) => s.id === status)?.label ?? status}</p>
          )}
        </Field>
      )}

      <Field label="Existing website">
        {readOnly ? <TextValue value={form.existingWebsite} /> : (
          <Input type="url" value={form.existingWebsite} onChange={(e) => set('existingWebsite', e.target.value)} placeholder="https://example.com" className={accessible ? ACCESSIBLE_FIELD_CLASS : undefined} />
        )}
      </Field>

      <Field label="Social media">
        <div className="space-y-2.5">
          {SOCIAL_PLATFORMS.map((platform) => {
            const Icon = SOCIAL_ICONS[platform.id] ?? Link2;
            const value = form.socialLinks[platform.id] ?? '';
            if (readOnly && !value) return null;
            return (
              <div key={platform.id} className="flex items-center gap-3">
                <div
                  className={
                    accessible
                      ? 'w-11 h-11 rounded-lg bg-muted border-2 border-black dark:border-white flex items-center justify-center text-black dark:text-white flex-shrink-0'
                      : 'w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground flex-shrink-0'
                  }
                  title={platform.label}
                >
                  <Icon className={accessible ? 'w-6 h-6' : 'w-4 h-4'} />
                </div>
                {readOnly ? (
                  <a href={value} target="_blank" rel="noopener noreferrer" className={accessible ? 'text-lg text-vare-purple hover:underline truncate font-semibold' : 'text-sm text-vare-purple hover:underline truncate'}>
                    {value}
                  </a>
                ) : (
                  <Input
                    value={value}
                    onChange={(e) => setSocial(platform.id, e.target.value)}
                    placeholder={`${platform.label} URL`}
                    className={accessible ? `flex-1 ${ACCESSIBLE_FIELD_CLASS}` : 'flex-1'}
                  />
                )}
              </div>
            );
          })}
          {readOnly && Object.values(form.socialLinks).every((v) => !v) && (
            <p className={accessible ? 'text-lg text-black dark:text-white' : 'text-sm text-muted-foreground'}>—</p>
          )}
        </div>
      </Field>

      <Field label="Reference websites (inspiration / competitors)">
        {readOnly ? <TextValue value={form.referenceWebsites} /> : (
          <Textarea rows={3} value={form.referenceWebsites} onChange={(e) => set('referenceWebsites', e.target.value)} placeholder="Reference URLs or competitor sites..." className={accessible ? ACCESSIBLE_FIELD_CLASS : undefined} />
        )}
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Timeline">
          {readOnly ? <TextValue value={form.timeline} /> : (
            <Input value={form.timeline} onChange={(e) => set('timeline', e.target.value)} placeholder="e.g. Launch by end of next month" className={accessible ? ACCESSIBLE_FIELD_CLASS : undefined} />
          )}
        </Field>
        <Field label="Budget range">
          {readOnly ? <TextValue value={form.budgetRange} /> : (
            <Input value={form.budgetRange} onChange={(e) => set('budgetRange', e.target.value)} placeholder="e.g. $2,000 - $5,000" className={accessible ? ACCESSIBLE_FIELD_CLASS : undefined} />
          )}
        </Field>
      </div>

      <Field label="Additional notes">
        {readOnly ? <TextValue value={form.additionalNotes} /> : (
          <Textarea rows={3} value={form.additionalNotes} onChange={(e) => set('additionalNotes', e.target.value)} placeholder="Anything else..." className={accessible ? ACCESSIBLE_FIELD_CLASS : undefined} />
        )}
      </Field>
    </div>
  );
}
