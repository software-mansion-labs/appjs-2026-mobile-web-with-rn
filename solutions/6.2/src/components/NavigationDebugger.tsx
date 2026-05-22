import {Ionicons} from '@expo/vector-icons';
import type {NavigationState, PartialState} from '@react-navigation/native';
import {useNavigationContainerRef, usePathname, useSegments} from 'expo-router';
import {useEffect, useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

type Props = {
  navigationRef: ReturnType<typeof useNavigationContainerRef>;
};

type AnyState = NavigationState | PartialState<NavigationState>;
type Tab = 'tree' | 'json';

type TreeItem = {label: string; active: boolean; depth: number};

function buildRouteTree(state: AnyState | undefined, depth = 0): TreeItem[] {
  if (!state?.routes) return [];

  const items: TreeItem[] = [];
  state.routes.forEach((route, i) => {
    const isActive = i === (state.index ?? 0);
    items.push({label: route.name, active: isActive, depth});
    if ('state' in route && route.state) {
      items.push(...buildRouteTree(route.state as AnyState, depth + 1));
    }
  });
  return items;
}

function NavigationDebuggerInner({navigationRef}: Props) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('tree');
  const [navState, setNavState] = useState<AnyState | undefined>(() =>
    navigationRef.isReady() ? navigationRef.getState() : undefined,
  );
  const pathname = usePathname();
  const segments = useSegments();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const unsubscribe = navigationRef.addListener('state', () => {
      setNavState(navigationRef.getState());
    });
    return unsubscribe;
  }, [navigationRef]);

  const tree = buildRouteTree(navState);
  const bottom = Math.max(insets.bottom, 16) + 8;

  return (
    <View
      style={[styles.container, {bottom}]}
      pointerEvents="box-none"
    >
      {open && (
        <View
          style={styles.panel}
          pointerEvents="box-none"
        >
          <View
            style={styles.header}
            pointerEvents="auto"
          >
            <Text style={styles.title}>Nav Debugger</Text>
            <Pressable
              onPress={() => setOpen(false)}
              hitSlop={10}
              style={styles.closeBtn}
            >
              <Ionicons
                name="close"
                size={16}
                color="#aaa"
              />
            </Pressable>
          </View>

          <View
            style={styles.pathRow}
            pointerEvents="auto"
          >
            <Text style={styles.pathLabel}>PATH</Text>
            <Text
              style={styles.pathValue}
              numberOfLines={1}
            >
              {pathname}
            </Text>
          </View>

          {segments.length > 0 && (
            <View
              style={styles.segmentsRow}
              pointerEvents="auto"
            >
              <Text style={styles.pathLabel}>SEG</Text>
              <Text
                style={styles.pathValue}
                numberOfLines={1}
              >
                {segments.join(' › ')}
              </Text>
            </View>
          )}

          <View
            style={styles.tabBar}
            pointerEvents="auto"
          >
            {(['tree', 'json'] as const).map((tab) => (
              <Pressable
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              >
                <Text style={[styles.tabBtnText, activeTab === tab && styles.tabBtnTextActive]}>
                  {tab === 'tree' ? 'Route Tree' : 'Full State'}
                </Text>
              </Pressable>
            ))}
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            pointerEvents="auto"
          >
            {activeTab === 'tree' ? (
              tree.length > 0 ? (
                tree.map((item, i) => (
                  <View
                    key={i}
                    style={[styles.treeItem, {paddingLeft: item.depth * 14 + 10}]}
                  >
                    <Text style={styles.treeArrow}>{item.active ? '▶' : '·'}</Text>
                    <Text style={[styles.treeName, item.active && styles.treeNameActive]}>
                      {item.label}
                    </Text>
                  </View>
                ))
              ) : (
                <Text style={styles.emptyText}>No state yet</Text>
              )
            ) : (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                pointerEvents="auto"
              >
                <Text style={styles.json}>{JSON.stringify(navState, null, 2)}</Text>
              </ScrollView>
            )}
          </ScrollView>
        </View>
      )}

      <Pressable
        onPress={() => setOpen((v) => !v)}
        style={({pressed}) => [styles.fab, open && styles.fabActive, {opacity: pressed ? 0.8 : 1}]}
        accessibilityLabel="Toggle navigation debugger"
        pointerEvents="auto"
      >
        <Ionicons
          name="git-network"
          size={20}
          color={open ? '#0A84FF' : '#aaa'}
        />
      </Pressable>
    </View>
  );
}

export function NavigationDebugger(props: Props) {
  if (!__DEV__) return null;
  return <NavigationDebuggerInner {...props} />;
}

const PANEL_WIDTH = 290;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 12,
    alignItems: 'flex-start',
    zIndex: 9999,
  },
  panel: {
    width: PANEL_WIDTH,
    maxHeight: 380,
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    marginBottom: 8,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#3A3A3C',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#3A3A3C',
  },
  title: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  closeBtn: {
    padding: 2,
  },
  pathRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 2,
    gap: 8,
  },
  segmentsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 2,
    paddingBottom: 6,
    gap: 8,
  },
  pathLabel: {
    color: '#636366',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
    fontFamily: 'monospace',
    minWidth: 30,
  },
  pathValue: {
    color: '#98C4FF',
    fontSize: 11,
    fontFamily: 'monospace',
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#3A3A3C',
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
  },
  tabBtnActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#0A84FF',
  },
  tabBtnText: {
    color: '#636366',
    fontSize: 11,
    fontWeight: '500',
  },
  tabBtnTextActive: {
    color: '#0A84FF',
    fontWeight: '600',
  },
  scroll: {
    maxHeight: 240,
  },
  scrollContent: {
    paddingVertical: 6,
  },
  treeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 3,
    gap: 6,
  },
  treeArrow: {
    color: '#FF9F0A',
    fontSize: 10,
    width: 12,
    textAlign: 'center',
  },
  treeName: {
    color: '#8E8E93',
    fontSize: 12,
    fontFamily: 'monospace',
  },
  treeNameActive: {
    color: '#fff',
    fontWeight: '600',
  },
  emptyText: {
    color: '#636366',
    fontSize: 12,
    padding: 12,
    fontStyle: 'italic',
  },
  json: {
    color: '#30D158',
    fontSize: 10,
    fontFamily: 'monospace',
    lineHeight: 16,
    padding: 10,
  },
  fab: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#1C1C1E',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#3A3A3C',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  fabActive: {
    borderColor: '#0A84FF',
  },
});
