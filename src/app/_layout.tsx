import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { C } from '@/constants/culori';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: C.fundal },
          headerTintColor: C.text,
          headerTitleStyle: { color: C.text },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: C.fundal },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="exercitiu/[id]" options={{ title: 'Exercițiu' }} />
      </Stack>
    </>
  );
}
