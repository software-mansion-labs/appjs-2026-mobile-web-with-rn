import {router} from 'expo-router';
import {StyleSheet, View} from 'react-native';
import {Menu} from '@/components/Menu';

export default function ActionSheetScreen() {
  return (
    <View style={styles.container}>
      <Menu
        identity="bottom sheet"
        onClose={() => router.back()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  text: {
    fontSize: 18,
  },
});
