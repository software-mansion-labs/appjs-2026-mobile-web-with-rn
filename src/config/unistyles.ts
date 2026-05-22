import {StyleSheet} from 'react-native-unistyles';

const lightTheme = {
  colors: {
    tierFree: '#888',
    tierPremium: '#FF5500',
    tierPro: '#7B3FE4',
    tierFreeBg: '#f0f0f0',
    tierPremiumBg: '#FFE6D6',
    tierProBg: '#EFE5FB',
    surface: '#fff',
    text: '#222',
    textMuted: '#777',
  },
  spacing: {xs: 4, md: 12, lg: 16, xl: 20},
  radius: {md: 12, lg: 16, pill: 999},
} as const;

const breakpoints = {xs: 0, sm: 600} as const;

type AppThemes = {
  light: typeof lightTheme;
};

type AppBreakpoints = typeof breakpoints;

declare module 'react-native-unistyles' {
  export interface UnistylesThemes extends AppThemes {}
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

StyleSheet.configure({
  themes: {light: lightTheme},
  breakpoints,
});
