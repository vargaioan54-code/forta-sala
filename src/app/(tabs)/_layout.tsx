import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';

import { C } from '@/constants/culori';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: C.fundal },
        headerTintColor: C.text,
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: C.fundal },
        tabBarStyle: {
          backgroundColor: C.card,
          borderTopColor: C.margine,
          height: 62,
          paddingTop: 6,
        },
        tabBarActiveTintColor: C.accent,
        tabBarInactiveTintColor: C.textSecundar,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Exerciții',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="barbell" color={color as string} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="jurnal"
        options={{
          title: 'Jurnal',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="journal" color={color as string} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="progres"
        options={{
          title: 'Progres',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="trending-up" color={color as string} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
