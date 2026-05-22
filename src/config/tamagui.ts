import {createTamagui} from '@tamagui/core';
import {defaultConfig} from '@tamagui/config/v5';

export const tamaguiConfig = createTamagui({
  ...defaultConfig,
  tokens: {
    ...defaultConfig.tokens,
    color: {
      surface: '#fff',
      text: '#222',
      textMuted: '#777',
      tierFree: '#888',
      tierPremium: '#FF5500',
      tierPro: '#7B3FE4',
      tierFreeBg: '#f0f0f0',
      tierPremiumBg: '#FFE6D6',
      tierProBg: '#EFE5FB',
    } as const,
    space: {
      ...defaultConfig.tokens.space,
      xs: 4,
      md: 12,
      lg: 16,
      xl: 20,
    } as const,
    radius: {
      ...defaultConfig.tokens.radius,
      md: 12,
      lg: 16,
      pill: 999,
    } as const,
  },
  media: {
    sm: {minWidth: 600},
  } as const,
  settings: {
    ...defaultConfig.settings,
    onlyAllowShorthands: false,
  },
});

type Conf = typeof tamaguiConfig;

declare module '@tamagui/core' {
  interface TamaguiCustomConfig extends Conf {}
}
