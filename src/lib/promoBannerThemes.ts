// Shared between the portal/admin banner forms (prefill emoji + colors when a
// theme is picked, still editable after) and the public PromoBanner component
// (fallback if a banner is ever missing emoji/color fields). Keeping this in
// one place means the preset list only needs updating once.

export type PromoBannerThemeId =
  | 'HALLOWEEN'
  | 'THANKSGIVING'
  | 'CHRISTMAS'
  | 'NEW_YEAR'
  | 'VALENTINES'
  | 'JULY_FOURTH'
  | 'BLACK_FRIDAY'
  | 'CUSTOM';

export interface PromoBannerPreset {
  id: PromoBannerThemeId;
  label: string;
  emoji: string;
  colorFrom: string;
  colorTo: string;
}

export const PROMO_BANNER_PRESETS: Record<PromoBannerThemeId, PromoBannerPreset> = {
  HALLOWEEN: { id: 'HALLOWEEN', label: 'Halloween', emoji: '🎃', colorFrom: '#f97316', colorTo: '#3b0764' },
  THANKSGIVING: { id: 'THANKSGIVING', label: 'Thanksgiving', emoji: '🦃', colorFrom: '#d97706', colorTo: '#7c2d12' },
  CHRISTMAS: { id: 'CHRISTMAS', label: 'Christmas', emoji: '🎄', colorFrom: '#dc2626', colorTo: '#15803d' },
  NEW_YEAR: { id: 'NEW_YEAR', label: 'New Year', emoji: '🎉', colorFrom: '#eab308', colorTo: '#6d28d9' },
  VALENTINES: { id: 'VALENTINES', label: "Valentine's Day", emoji: '💝', colorFrom: '#ec4899', colorTo: '#be123c' },
  JULY_FOURTH: { id: 'JULY_FOURTH', label: 'July 4th', emoji: '🎆', colorFrom: '#dc2626', colorTo: '#1d4ed8' },
  BLACK_FRIDAY: { id: 'BLACK_FRIDAY', label: 'Black Friday', emoji: '🛍️', colorFrom: '#111827', colorTo: '#a16207' },
  CUSTOM: { id: 'CUSTOM', label: 'Custom', emoji: '✨', colorFrom: '#7c4dbb', colorTo: '#ec4899' },
};

export const PROMO_BANNER_THEME_OPTIONS: PromoBannerPreset[] = Object.values(PROMO_BANNER_PRESETS);
