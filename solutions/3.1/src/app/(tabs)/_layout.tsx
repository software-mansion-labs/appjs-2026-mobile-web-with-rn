import FontAwesome from '@expo/vector-icons/FontAwesome';
import {Tabs} from 'expo-router';
import SideBar, {SIDEBAR_WIDTH} from '@/components/SideBar';
import {Platform, useWindowDimensions} from 'react-native';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {FloatingActionButton} from '@/components/FloatingActionButton';

const renderSideBar = (props: BottomTabBarProps) => <SideBar {...props} />;

export default function RootLayout() {
  const {width} = useWindowDimensions();
  const isWideWeb = Platform.OS === 'web' && width > 600;

  return (
    <>
      <Tabs
        tabBar={isWideWeb ? renderSideBar : undefined}
        screenOptions={{
          tabBarActiveTintColor: '#FF5500',
          sceneStyle: isWideWeb ? {marginLeft: SIDEBAR_WIDTH} : undefined,
        }}
      >
        <Tabs.Screen
          name="(home)"
          options={{
            title: 'Home',
            tabBarIcon: ({color}) => (
              <FontAwesome
                size={28}
                name="home"
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            tabBarIcon: ({color}) => (
              <FontAwesome
                size={28}
                name="cog"
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="you"
          options={{
            title: 'You',
            tabBarIcon: ({color}) => (
              <FontAwesome
                size={28}
                name="user"
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="graph"
          options={{
            title: 'Graph',
            tabBarIcon: ({color}) => (
              <FontAwesome
                size={28}
                name="bar-chart"
                color={color}
              />
            ),
          }}
        />
      </Tabs>
      <FloatingActionButton />
    </>
  );
}
