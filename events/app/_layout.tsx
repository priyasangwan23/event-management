import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="create-event"
          options={{
            title: 'Create Event',
            headerBackTitle: 'Back',
            headerStyle: { backgroundColor: '#ffffff' },
            headerTintColor: '#2563eb',
            headerTitleStyle: { color: '#0f172a', fontWeight: '600' },
          }}
        />
        <Stack.Screen
          name="guest-list"
          options={{
            title: 'Guest List',
            headerBackTitle: 'Back',
            headerStyle: { backgroundColor: '#ffffff' },
            headerTintColor: '#2563eb',
            headerTitleStyle: { color: '#0f172a', fontWeight: '600' },
          }}
        />
        <Stack.Screen
          name="checkin"
          options={{
            title: 'Check In',
            headerBackTitle: 'Back',
            headerStyle: { backgroundColor: '#ffffff' },
            headerTintColor: '#2563eb',
            headerTitleStyle: { color: '#0f172a', fontWeight: '600' },
          }}
        />
        <Stack.Screen
          name="gallery"
          options={{
            title: 'Gallery',
            headerBackTitle: 'Back',
            headerStyle: { backgroundColor: '#ffffff' },
            headerTintColor: '#2563eb',
            headerTitleStyle: { color: '#0f172a', fontWeight: '600' },
          }}
        />
      </Stack>
      <StatusBar style="dark" />
    </>
  );
}
