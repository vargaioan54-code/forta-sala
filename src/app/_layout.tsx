import { Stack, usePathname, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';

import { useDepozit } from '@/date/depozit';
import { culori } from '@/tema';

export default function AsezareRadacina() {
  const { date: profil, gata } = useDepozit((d) => d.profil);
  const router = useRouter();
  const cale = usePathname();

  // poarta de onboarding: fără profil nu se intră în aplicație
  useEffect(() => {
    if (!gata) return;
    if (!profil && cale !== '/onboarding') router.replace('/onboarding');
  }, [gata, profil, cale, router]);

  if (!gata) return <View style={{ backgroundColor: culori.fundal, flex: 1 }} />;

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: culori.fundal },
          headerTintColor: culori.text,
          headerTitleStyle: { color: culori.text, fontWeight: '800' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: culori.fundal },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="antrenament" options={{ headerShown: false }} />
        <Stack.Screen name="profil" options={{ title: 'Profil' }} />
        <Stack.Screen name="harta" options={{ title: 'Hartă musculară' }} />
        <Stack.Screen name="antrenor" options={{ title: 'Antrenor AI' }} />
        <Stack.Screen name="exercitiu/[id]" options={{ title: '' }} />
        <Stack.Screen name="plan/[id]" options={{ title: 'Plan' }} />
        <Stack.Screen name="rezumat/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="istoric" options={{ title: 'Istoric antrenamente' }} />
        <Stack.Screen name="recorduri" options={{ title: 'Recorduri personale' }} />
        <Stack.Screen name="masuratori" options={{ title: 'Măsurători' }} />
      </Stack>
    </>
  );
}
