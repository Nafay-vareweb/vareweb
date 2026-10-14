// Shared between the portal/admin banner forms (prefill emoji + colors when a
// theme is picked, still editable after), the US-holiday scheduler (which
// styles each generated campaign with its event's theme) and the public
// PromoBanner component (fallback if a banner is ever missing emoji/color
// fields). Keeping this in one place means the preset list only needs
// updating once. Gradients are dark enough to keep the banner's white text
// readable.

export type PromoBannerThemeId =
  | 'HALLOWEEN'
  | 'THANKSGIVING'
  | 'CHRISTMAS'
  | 'NEW_YEAR'
  | 'VALENTINES'
  | 'JULY_FOURTH'
  | 'BLACK_FRIDAY'
  | 'CUSTOM'
  | 'ST_PATRICKS'
  | 'EASTER'
  | 'MOTHERS_DAY'
  | 'FATHERS_DAY'
  | 'BACK_TO_SCHOOL'
  | 'CYBER_MONDAY'
  | 'PATRIOTIC';

export interface PromoBannerPreset {
  id: PromoBannerThemeId;
  label: string;
  emoji: string;
  colorFrom: string;
  colorTo: string;
}

export const PROMO_BANNER_PRESETS: Record<PromoBannerThemeId, PromoBannerPreset> = {
  NEW_YEAR: { id: 'NEW_YEAR', label: 'New Year', emoji: '🎉', colorFrom: '#ca8a04', colorTo: '#6d28d9' },
  VALENTINES: { id: 'VALENTINES', label: "Valentine's Day", emoji: '💝', colorFrom: '#db2777', colorTo: '#be123c' },
  ST_PATRICKS: { id: 'ST_PATRICKS', label: "St. Patrick's Day", emoji: '☘️', colorFrom: '#15803d', colorTo: '#065f46' },
  EASTER: { id: 'EASTER', label: 'Easter', emoji: '🐣', colorFrom: '#c026d3', colorTo: '#6d28d9' },
  MOTHERS_DAY: { id: 'MOTHERS_DAY', label: "Mother's Day", emoji: '💐', colorFrom: '#e11d48', colorTo: '#9d174d' },
  FATHERS_DAY: { id: 'FATHERS_DAY', label: "Father's Day", emoji: '👔', colorFrom: '#0369a1', colorTo: '#1e3a8a' },
  JULY_FOURTH: { id: 'JULY_FOURTH', label: 'July 4th', emoji: '🎆', colorFrom: '#dc2626', colorTo: '#1d4ed8' },
  // ⭐ rather than a flag: Windows renders flag emoji as plain letters ("US").
  PATRIOTIC: { id: 'PATRIOTIC', label: 'Patriotic (Memorial / Labor / Presidents’ Day)', emoji: '⭐', colorFrom: '#b91c1c', colorTo: '#1e3a8a' },
  BACK_TO_SCHOOL: { id: 'BACK_TO_SCHOOL', label: 'Back to School', emoji: '🎒', colorFrom: '#1d4ed8', colorTo: '#b45309' },
  HALLOWEEN: { id: 'HALLOWEEN', label: 'Halloween', emoji: '🎃', colorFrom: '#ea580c', colorTo: '#3b0764' },
  THANKSGIVING: { id: 'THANKSGIVING', label: 'Thanksgiving', emoji: '🦃', colorFrom: '#d97706', colorTo: '#7c2d12' },
  BLACK_FRIDAY: { id: 'BLACK_FRIDAY', label: 'Black Friday', emoji: '🛍️', colorFrom: '#111827', colorTo: '#a16207' },
  CYBER_MONDAY: { id: 'CYBER_MONDAY', label: 'Cyber Monday', emoji: '💻', colorFrom: '#0e7490', colorTo: '#4c1d95' },
  CHRISTMAS: { id: 'CHRISTMAS', label: 'Christmas', emoji: '🎄', colorFrom: '#dc2626', colorTo: '#15803d' },
  CUSTOM: { id: 'CUSTOM', label: 'Custom', emoji: '✨', colorFrom: '#7c4dbb', colorTo: '#ec4899' },
};

export const PROMO_BANNER_THEME_OPTIONS: PromoBannerPreset[] = Object.values(PROMO_BANNER_PRESETS);
