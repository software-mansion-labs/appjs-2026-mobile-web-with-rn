import {View, Text, StyleSheet} from 'react-native';

export default function You() {
  return (
    <View style={styles.container}>
      <Text style={styles.placeholder}>You</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholder: {
    fontSize: 24,
    color: '#888',
  },
});
