import {NativeTabs} from 'expo-router/unstable-native-tabs';
import {FloatingActionButton} from '@/components/FloatingActionButton';

const ACCENT_COLOR = '#FF5500';
const ACCENT_COLOR_TRANSLUCENT = '#FF550022';
const INACTIVE_COLOR = '#8E8E93';
const BACKGROUND_COLOR = '#FFFFFF';

export default function RootLayout() {
  return (
    <>
      <NativeTabs
        tintColor={ACCENT_COLOR}
        backgroundColor={BACKGROUND_COLOR}
        iconColor={{default: INACTIVE_COLOR, selected: ACCENT_COLOR}}
        labelStyle={{
          default: {color: INACTIVE_COLOR},
          selected: {color: ACCENT_COLOR},
        }}
        rippleColor={ACCENT_COLOR_TRANSLUCENT}
        indicatorColor={ACCENT_COLOR_TRANSLUCENT}
      >
        <NativeTabs.Trigger name="(home)">
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf="house.fill"
            md="home"
          />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="settings">
          <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf="gearshape.fill"
            md="settings"
          />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="you">
          <NativeTabs.Trigger.Label>You</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf="person.fill"
            md="person"
          />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="graph">
          <NativeTabs.Trigger.Label>Graph</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf="chart.bar.fill"
            md="bar_chart"
          />
        </NativeTabs.Trigger>
      </NativeTabs>
      <FloatingActionButton />
    </>
  );
}
