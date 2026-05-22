import {View, StyleSheet} from 'react-native';
import {Route} from 'expo-router';
import {FontAwesome} from '@expo/vector-icons';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import React from 'react';

export const SIDEBAR_WIDTH = 72;

type SideBarRoute = {
  title: string;
  icon: keyof typeof FontAwesome.glyphMap;
  url: Route;
};

const sideBarRoutes: SideBarRoute[] = [
  {title: 'Home', icon: 'home', url: '/'},
  {title: 'Settings', icon: 'cog', url: '/'},
  {title: 'You', icon: 'user', url: '/'},
];

export default function SideBar(_props: BottomTabBarProps) {
  return (
    <View style={styles.sidebar}>
      {sideBarRoutes.map((route) => (
        <React.Fragment key={route.title} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: SIDEBAR_WIDTH,
    height: '100%',
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderColor: '#eee',
    paddingTop: 40,
    alignItems: 'center',
    position: 'absolute',
  },
  tabItem: {
    width: '100%',
    height: SIDEBAR_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
