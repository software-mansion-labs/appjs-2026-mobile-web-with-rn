import {Ionicons} from '@expo/vector-icons';
import {useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Menu} from '@/components/Menu';

export function FloatingActionButton() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      {visible && (
        <Pressable
          style={styles.backdrop}
          onPress={() => setVisible(false)}
        />
      )}
      <SafeAreaView
        edges={['bottom']}
        style={styles.container}
        pointerEvents="box-none"
      >
        {visible && (
          <View style={styles.card}>
            <Menu
              identity="popover"
              onClose={() => setVisible(false)}
            />
          </View>
        )}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open actions"
          onPress={() => setVisible(true)}
          style={({pressed}) => [styles.fab, {opacity: pressed ? 0.85 : 1}]}
        >
          <Ionicons
            name="add"
            size={32}
            color="#fff"
          />
        </Pressable>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    alignItems: 'flex-end',
    zIndex: 11,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#208AEF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
  },
  card: {
    minWidth: 180,
    marginBottom: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
});
