import {Ionicons} from '@expo/vector-icons';
import {useRouter} from 'expo-router';
import {Pressable, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

export function FloatingActionButton() {
  const router = useRouter();

  return (
    <SafeAreaView
      edges={['bottom']}
      style={styles.container}
      pointerEvents="box-none"
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open actions"
        onPress={() => router.push('/action-sheet')}
        style={({pressed}) => [styles.fab, {opacity: pressed ? 0.85 : 1}]}
      >
        <Ionicons
          name="add"
          size={32}
          color="#fff"
        />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 60,
    right: 16,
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
    zIndex: 1,
  },
});
