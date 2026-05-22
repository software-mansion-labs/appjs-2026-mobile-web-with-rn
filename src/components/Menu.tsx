import {useRouter} from 'expo-router';
import {Platform, Pressable, StyleSheet, Text, View} from 'react-native';

export function Menu({identity, onClose}: {identity: string; onClose: () => void}) {
  const router = useRouter();

  const items = [
    {
      label: 'Add activity',
      onPress: () => {
        onClose();
        // Todo: remove this and update excercise
        router.push('/add-activity');
      },
    },
  ];

  return (
    <View style={styles.container}>
      {items.map((item) => (
        <Pressable
          key={item.label}
          onPress={item.onPress}
          style={({pressed, hovered}) => [
            styles.item,
            hovered && styles.itemHovered,
            pressed && styles.itemPressed,
          ]}
        >
          <Text style={styles.itemLabel}>{item.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: Platform.OS === 'web' ? 'flex-start' : 'center',
  },
  text: {
    fontSize: 16,
    color: '#111',
  },
  item: {
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  itemHovered: {
    backgroundColor: '#f0f0f0',
  },
  itemPressed: {
    opacity: 0.6,
  },
  itemLabel: {
    fontSize: 16,
    color: '#111',
  },
});
