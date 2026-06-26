export const colors = {
  saffron: '#FF9933',
  saffronDark: '#E8821A',
  saffronLight: '#FFB366',
  saffron50: '#FFF4E6',
  navy: '#000080',
  blue: '#1A56C4',
  green: '#138808',
  greenDark: '#0D6B05',
  darkBg: '#0A0A0A',
  darkSurface: '#111111',
  darkBorder: '#2F2F2F',
  lightBg: '#FAFAFA',
  white: '#FFFFFF',
  muted: '#6B7280',
  gray500: '#6B7280',
} as const;

export type ColorScheme = 'light' | 'dark';

export function getThemeColors(scheme: ColorScheme) {
  const isDark = scheme === 'dark';
  return {
    background: isDark ? colors.darkBg : colors.lightBg,
    surface: isDark ? colors.darkSurface : colors.white,
    border: isDark ? colors.darkBorder : '#E5E7EB',
    text: isDark ? '#EDEDED' : '#171717',
    textSecondary: colors.muted,
    primary: colors.saffron,
    tabActive: colors.saffron,
    tabInactive: colors.gray500,
  };
}
