import {Stack} from 'expo-router';
import {FloatingActionButton} from '@/components/FloatingActionButton';

export default function RootLayout() {
  return (
    <>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{headerShown: false}}
        />
      </Stack>
      <FloatingActionButton />
    </>
  );
}
