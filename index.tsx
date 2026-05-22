import {ExpoRoot} from 'expo-router';
import {registerRootComponent} from 'expo';
import {TamaguiProvider} from '@tamagui/core';
import {tamaguiConfig} from '@/config/tamagui';
import '@expo/metro-runtime';
import '@/config/unistyles';

import './global.css';
import './strict.css';

export function App() {
  const ctx = require.context('./src/app');
  return (
    <TamaguiProvider
      config={tamaguiConfig}
      defaultTheme="light"
    >
      <ExpoRoot context={ctx} />
    </TamaguiProvider>
  );
}

registerRootComponent(App);
