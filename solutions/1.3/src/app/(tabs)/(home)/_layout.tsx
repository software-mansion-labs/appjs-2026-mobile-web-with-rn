import {Stack} from 'expo-router';
import {Platform} from 'react-native';

export default function HomeLayout() {
  return (
    <Stack screenOptions={{headerShown: Platform.OS !== 'web'}}>
      <Stack.Screen
        name="index"
        options={{headerShown: false}}
      />
      <Stack.Screen name="activity/[activityId]" />
    </Stack>
  );
}
