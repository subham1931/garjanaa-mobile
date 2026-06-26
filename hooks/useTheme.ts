import { useColorScheme as useRNColorScheme } from 'react-native';
import { getThemeColors, type ColorScheme } from '@/theme/colors';

export function useTheme() {
  const scheme = (useRNColorScheme() ?? 'light') as ColorScheme;
  const colors = getThemeColors(scheme);
  const isDark = scheme === 'dark';

  return { scheme, colors, isDark };
}
