'use client';

import type { FieldBinding } from '@/hooks/useContactFields';
import { cn } from '@/lib/utils';

/**
 * The inline message under an email / phone input: the problem in plain words,
 * and — for likely typos — a one-tap "Did you mean …?". Renders nothing until
 * the person has left the field or tried to submit.
 *
 * `onDark` swaps to lighter colours for surfaces that are always dark (the
 * footer, the careers modal); everything else follows the light/dark theme.
 */
export function FieldMessage({ field, onDark = false, className }: { field: FieldBinding; onDark?: boolean; className?: string }) {
  if (!field.error && !field.suggestion) return null;
  const tone = field.error
    ? onDark
      ? 'text-red-300'
      : 'text-red-600 dark:text-red-400'
    : onDark
      ? 'text-amber-300'
      : 'text-amber-700 dark:text-amber-400';
  return (
    <p id={field.messageId} role={field.error ? 'alert' : undefined} className={cn('mt-1.5 ml-1 text-xs leading-snug', tone, className)}>
      {field.error}
      {field.suggestion && (
        <>
          {field.error ? ' ' : ''}
          Did you mean{' '}
          <button type="button" onClick={field.applySuggestion} className="font-semibold underline underline-offset-2">
            {field.suggestion}
          </button>
          ?
        </>
      )}
    </p>
  );
}
