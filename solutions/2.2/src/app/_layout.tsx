import {Stack} from 'expo-router';

export default function Layout() {
  return (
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
    </Stack>
  );
}
