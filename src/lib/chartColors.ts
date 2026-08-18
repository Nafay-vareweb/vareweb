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

// Sequential ramp for the leads pipeline (new -> contacted -> qualified ->
// converted): one hue (this site's vare-purple), light to dark = "further
// along the funnel." "Lost" is a terminal negative outcome, not a step on
// this ramp, so it's colored with the reserved status-critical red instead.
export const PIPELINE_RAMP = ['#ede4f3', '#c9a8dd', '#9a5fc0', '#633585'] as const;
