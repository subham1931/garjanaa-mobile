import { MD3DarkTheme, MD3LightTheme, configureFonts } from 'react-native-paper';
import { colors } from './colors';

const fontConfig = {
  fontFamily: 'Inter_400Regular',
};

const poppinsBold = { fontFamily: 'Poppins_700Bold', fontWeight: '700' as const };
const poppinsSemi = { fontFamily: 'Poppins_600SemiBold', fontWeight: '600' as const };

export const lightPaperTheme = {
  ...MD3LightTheme,
  roundness: 12,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.saffron,
    onPrimary: '#FFFFFF',
    primaryContainer: colors.saffron50,
    secondary: colors.navy,
    tertiary: colors.green,
    background: colors.lightBg,
    surface: colors.white,
    surfaceVariant: '#F3F4F6',
    outline: '#E5E7EB',
    onSurface: '#171717',
    onSurfaceVariant: colors.muted,
  },
  fonts: configureFonts({ config: fontConfig }),
};

export const darkPaperTheme = {
  ...MD3DarkTheme,
  roundness: 12,
  colors: {
    ...MD3DarkTheme.colors,
    primary: colors.saffron,
    onPrimary: '#FFFFFF',
    primaryContainer: colors.saffronDark,
    secondary: colors.blue,
    tertiary: colors.green,
    background: colors.darkBg,
    surface: colors.darkSurface,
    surfaceVariant: '#1A1A1A',
    outline: colors.darkBorder,
    onSurface: '#EDEDED',
    onSurfaceVariant: colors.muted,
  },
  fonts: configureFonts({ config: fontConfig }),
};

export const paperFonts = {
  poppinsBold,
  poppinsSemi,
};
