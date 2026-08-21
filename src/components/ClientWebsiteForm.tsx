'use client';

import { Textarea } from '@/components/ui/textarea';
import {
  WEBSITE_PURPOSE_OPTIONS,
  PRIMARY_ACTION_OPTIONS,
  DESIGN_STYLE_OPTIONS,
  CONTENT_READY_OPTIONS,
  GRAPHICS_NEEDED_OPTIONS,
} from '@/lib/clientProjectFields';
import { useAccessibleMode } from '@/components/AccessibleModeContext';

// "Website Form" — the original pre-sale questionnaire content (business
// description, website purpose, target audience, design style, etc.).
// Admin-only write (see /api/admin/clients/[id]/project's full
// clientProjectSchema vs the client route's clientEditableProjectSchema,
// which structurally excludes these fields). The client and employee portal
// only ever render this in readOnly mode — it's a record of what the client
// already told us, not a form to fill out again.

export type ClientWebsiteFormState = {
  businessDescription: string;
  websitePurpose: string[];
  targetAudience: string;
  primaryAction: string[];
  contentReadyStatus: string;
  designStyle: string;
  graphicsNeeded: string;
  brandGuidelinesNote: string;
};

export const EMPTY_WEBSITE_FORM: ClientWebsiteFormState = {
  businessDescription: '',
  websitePurpose: [],
  targetAudience: '',
  primaryAction: [],
  contentReadyStatus: '',
  designStyle: '',
  graphicsNeeded: '',
  brandGuidelinesNote: '',
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function websiteFormToState(p: any): ClientWebsiteFormState {
  if (!p) return EMPTY_WEBSITE_FORM;
  return {
    businessDescription: p.businessDescription ?? '',
    websitePurpose: Array.isArray(p.websitePurpose) ? p.websitePurpose : [],
    targetAudience: p.targetAudience ?? '',
    primaryAction: Array.isArray(p.primaryAction) ? p.primaryAction : [],
    contentReadyStatus: p.contentReadyStatus ?? '',
    designStyle: p.designStyle ?? '',
    graphicsNeeded: p.graphicsNeeded ?? '',
    brandGuidelinesNote: p.brandGuidelinesNote ?? '',
  };
}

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

function CheckboxGroup({
  options,
  values,
  onToggle,
  readOnly,
}: {
  options: readonly string[];
  values: string[];
  onToggle?: (option: string) => void;
  readOnly?: boolean;
}) {
  const accessible = useAccessibleMode();
  if (readOnly) {
    return values.length === 0 ? (
      <p className={accessible ? 'text-lg text-black dark:text-white' : 'text-sm text-muted-foreground'}>—</p>
    ) : (
      <div className="flex flex-wrap gap-1.5">
        {values.map((v) => (
          <span
            key={v}
            className={
              accessible
                ? 'px-3 py-1 rounded-full text-sm font-bold border-2 border-black dark:border-white text-black dark:text-white'
                : 'px-2 py-0.5 rounded-full text-[11px] font-medium bg-muted text-muted-foreground'
            }
          >
            {v}
          </span>
        ))}
      </div>
    );
  }
  return (
    <div className="space-y-2.5">
      {options.map((option) => (
        <label key={option} className={accessible ? 'flex items-center gap-3 cursor-pointer text-lg text-black dark:text-white font-medium' : 'flex items-center gap-3 cursor-pointer text-sm'}>
          <input
            type="checkbox"
            checked={values.includes(option)}
            onChange={() => onToggle?.(option)}
            className={accessible ? 'w-5 h-5 rounded accent-vare-purple' : 'w-4 h-4 rounded accent-vare-purple'}
          />
          {option}
        </label>
      ))}
    </div>
  );
}

function RadioGroup({
  name,
  options,
  value,
  onChange,
  readOnly,
}: {
  name: string;
  options: readonly string[];
  value: string;
  onChange?: (option: string) => void;
  readOnly?: boolean;
}) {
  const accessible = useAccessibleMode();
  if (readOnly) return <p className={accessible ? 'text-lg text-black dark:text-white' : 'text-sm'}>{value || '—'}</p>;
  return (
    <div className="space-y-2.5">
      {options.map((option) => (
        <label key={option} className={accessible ? 'flex items-center gap-3 cursor-pointer text-lg text-black dark:text-white font-medium' : 'flex items-center gap-3 cursor-pointer text-sm'}>
          <input
            type="radio"
            name={name}
            checked={value === option}
            onChange={() => onChange?.(option)}
            className={accessible ? 'w-5 h-5 accent-vare-purple' : 'w-4 h-4 accent-vare-purple'}
          />
          {option}
        </label>
      ))}
    </div>
  );
}

export function ClientWebsiteForm({
  form,
  onChange,
  readOnly = false,
}: {
  form: ClientWebsiteFormState;
  onChange?: (next: ClientWebsiteFormState) => void;
  readOnly?: boolean;
}) {
  const set = <K extends keyof ClientWebsiteFormState>(key: K, value: ClientWebsiteFormState[K]) => {
    if (onChange) onChange({ ...form, [key]: value });
  };
  const toggle = (key: 'websitePurpose' | 'primaryAction', option: string) => {
    if (!onChange) return;
    const list = form[key];
    onChange({ ...form, [key]: list.includes(option) ? list.filter((v) => v !== option) : [...list, option] });
  };

  return (
    <div className="space-y-4">
      {!readOnly && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-500/20 bg-amber-50 dark:bg-amber-500/10 p-4">
          <p className="text-sm text-amber-800 dark:text-amber-400">
            This is a record of what the client told us before the project started — not editable by the client. Update it here if they share new details.
          </p>
        </div>
      )}

      <Field label="Business description">
        {readOnly ? <TextValue value={form.businessDescription} /> : (
          <Textarea rows={4} value={form.businessDescription} onChange={(e) => set('businessDescription', e.target.value)} placeholder="Describe the business..." />
        )}
      </Field>

      <Field label="Main purpose of the website">
        <CheckboxGroup options={WEBSITE_PURPOSE_OPTIONS} values={form.websitePurpose} onToggle={(o) => toggle('websitePurpose', o)} readOnly={readOnly} />
      </Field>

      <Field label="Target audience">
        {readOnly ? <TextValue value={form.targetAudience} /> : (
          <Textarea rows={2} value={form.targetAudience} onChange={(e) => set('targetAudience', e.target.value)} placeholder="Describe the target audience..." />
        )}
      </Field>

      <Field label="Primary action for visitors">
        <CheckboxGroup options={PRIMARY_ACTION_OPTIONS} values={form.primaryAction} onToggle={(o) => toggle('primaryAction', o)} readOnly={readOnly} />
      </Field>

      <Field label="Content readiness">
        <RadioGroup name="contentReadyStatus" options={CONTENT_READY_OPTIONS} value={form.contentReadyStatus} onChange={(v) => set('contentReadyStatus', v)} readOnly={readOnly} />
      </Field>

      <Field label="Design style">
        <RadioGroup name="designStyle" options={DESIGN_STYLE_OPTIONS} value={form.designStyle} onChange={(v) => set('designStyle', v)} readOnly={readOnly} />
      </Field>

      <Field label="Graphics needed">
        <RadioGroup name="graphicsNeeded" options={GRAPHICS_NEEDED_OPTIONS} value={form.graphicsNeeded} onChange={(v) => set('graphicsNeeded', v)} readOnly={readOnly} />
      </Field>

      <Field label="Brand style guide / design preferences">
        {readOnly ? <TextValue value={form.brandGuidelinesNote} /> : (
          <Textarea rows={3} value={form.brandGuidelinesNote} onChange={(e) => set('brandGuidelinesNote', e.target.value)} placeholder="Brand preferences..." />
        )}
      </Field>
    </div>
  );
}
