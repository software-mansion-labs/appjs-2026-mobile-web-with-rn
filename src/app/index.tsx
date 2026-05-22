import {StyleSheet, View} from 'react-native';
import ActivityList from '@/components/activity/ActivityList';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ActivityList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    maxWidth: 1000,
    flex: 1,
    justifyContent: 'center',
  },
});
