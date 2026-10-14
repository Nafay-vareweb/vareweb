// Fixed, reserved status colors (never reused for generic series identity) —
// the validated reference values from the dataviz skill's palette: distinct
// from this site's vare-* categorical hues, ships with icon+label wherever
// warning/serious sit below 3:1 on a light surface.
export const STATUS_COLORS = {
  good: '#0ca30c',
  warning: '#fab219',
  serious: '#ec835a',
  critical: '#d03b3b',
  neutral: '#9ca3af',
} as const;

// The leads-pipeline ramp (new -> contacted -> qualified -> converted) lives
// in globals.css as --pipeline-1..4 under .console-root, with separately
// validated light and dark steps.
