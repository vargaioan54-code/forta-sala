import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { ColorValue, Platform } from 'react-native';

import { culori } from '@/tema';

const icona = (nume: keyof typeof Ionicons.glyphMap) => {
  const Icona = ({ color, size }: { color: ColorValue; size: number }) => (
    <Ionicons name={nume} size={size} color={color as string} />
  );
  Icona.displayName = `Icona(${nume})`;
  return Icona;
};

export default function AsezareTaburi() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: culori.accent,
        tabBarInactiveTintColor: culori.textTertiar,
        tabBarStyle: {
          backgroundColor: culori.card,
          borderTopColor: culori.margine,
          borderTopWidth: 1,
          height: Platform.OS === 'web' ? 64 : 88,
          paddingBottom: Platform.OS === 'web' ? 8 : 28,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        sceneStyle: { backgroundColor: culori.fundal },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Acasă', tabBarIcon: icona('home') }} />
      <Tabs.Screen name="plan" options={{ title: 'Plan', tabBarIcon: icona('calendar') }} />
      <Tabs.Screen
        name="exercitii"
        options={{ title: 'Exerciții', tabBarIcon: icona('barbell') }}
      />
      <Tabs.Screen
        name="progres"
        options={{ title: 'Progres', tabBarIcon: icona('stats-chart') }}
      />
    </Tabs>
  );
}
