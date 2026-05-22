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
        <Stack.Screen
          name="action-sheet"
          options={{
            presentation: 'formSheet',
            sheetAllowedDetents: 'fitToContents',
            sheetGrabberVisible: true,
            sheetCornerRadius: 16,
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="add-activity"
          options={{presentation: 'modal', title: 'New activity'}}
        />
      </Stack>
      <FloatingActionButton />
    </>
  );
}
