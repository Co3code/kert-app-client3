import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false, // Cleaner look for a single-purpose utility app
          contentStyle: { backgroundColor: '#0f172a' }, // Deep navy background
        }}
      >
        <Stack.Screen name="index" />
      </Stack>
    </>
  );
}