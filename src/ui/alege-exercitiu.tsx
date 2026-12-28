import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { filtreaza, urlPoza } from '@/date/exercitii';
import { GRUPE, NUME_ECHIPAMENT } from '@/date/taxonomie';
import { Exercitiu, GrupaId } from '@/date/tipuri';
import { culori, raze, spatii, text as T } from '@/tema';
import { Chip, Gol } from '@/ui';

/** Selector reutilizabil: apare ca modal în antrenament și în editorul de plan. */
export default function AlegeExercitiu({
  titlu,
  onAlege,
  onInchide,
  grupeSugerate,
}: {
  titlu: string;
  onAlege: (exercitiuId: string) => void;
  onInchide: () => void;
  grupeSugerate?: GrupaId[];
}) {
  const [cautare, setCautare] = useState('');
  const [grupa, setGrupa] = useState<GrupaId | null>(grupeSugerate?.[0] ?? null);

  const lista = useMemo(() => filtreaza({ cautare, grupa }), [cautare, grupa]);

  const randeaza = ({ item }: { item: Exercitiu }) => (
    <Pressable
      onPress={() => onAlege(item.id)}
      style={({ pressed }) => [s.rand, pressed && { opacity: 0.7 }]}>
      <Image
        source={{ uri: urlPoza(item.poze[0]) }}
        style={s.poza}
        contentFit="cover"
        cachePolicy="disk"
        recyclingKey={item.id}
      />
      <View style={s.text}>
        <Text style={s.nume} numberOfLines={2}>
          {item.nume}
        </Text>
        <Text style={s.sub}>
          {GRUPE.find((g) => g.id === item.grupa)?.nume} · {NUME_ECHIPAMENT[item.echipament]}
        </Text>
      </View>
      <Ionicons name="add-circle" size={24} color={culori.accent} />
    </Pressable>
  );

  return (
    <SafeAreaView style={s.ecran} edges={['top', 'bottom']}>
      <View style={s.antet}>
        <Text style={s.titlu}>{titlu}</Text>
        <Pressable onPress={onInchide} hitSlop={10} style={s.inchide}>
          <Ionicons name="close" size={22} color={culori.text} />
        </Pressable>
      </View>

      <View style={s.cautareCutie}>
        <Ionicons name="search" size={17} color={culori.textTertiar} />
        <TextInput
          value={cautare}
          onChangeText={setCautare}
          placeholder="Caută exercițiu"
          placeholderTextColor={culori.textTertiar}
          style={s.cautareInput}
          autoFocus
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={s.chipuriBara}
        contentContainerStyle={s.chipuri}>
        <Chip titlu="Toate" activ={!grupa} onPress={() => setGrupa(null)} />
        {GRUPE.map((g) => (
          <Chip
            key={g.id}
            titlu={g.nume}
            activ={grupa === g.id}
            onPress={() => setGrupa(grupa === g.id ? null : g.id)}
          />
        ))}
      </ScrollView>

      <FlatList
        data={lista}
        keyExtractor={(e) => e.id}
        renderItem={randeaza}
        contentContainerStyle={s.lista}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={12}
        ListEmptyComponent={
          <Gol icona="search-outline" titlu="Niciun rezultat" mesaj="Încearcă alt termen." />
        }
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  ecran: { backgroundColor: culori.fundal, flex: 1 },
  antet: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spatii.l,
    paddingVertical: spatii.m,
  },
  titlu: { ...T.titlu },
  inchide: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.pastila,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  cautareCutie: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.mediu,
    flexDirection: 'row',
    gap: spatii.s,
    marginHorizontal: spatii.l,
    paddingHorizontal: spatii.m,
  },
  cautareInput: { color: culori.text, flex: 1, fontSize: 14.5, paddingVertical: 12 },
  // flexGrow/Shrink 0 — altfel bara orizontală se întinde peste listă într-un container coloană
  chipuriBara: { flexGrow: 0, flexShrink: 0 },
  chipuri: { alignItems: 'flex-start', gap: spatii.s, padding: spatii.l },
  lista: { gap: spatii.s, paddingBottom: spatii.xxl, paddingHorizontal: spatii.l },
  rand: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.mare,
    flexDirection: 'row',
    gap: spatii.m,
    padding: spatii.s,
    paddingRight: spatii.m,
  },
  poza: { backgroundColor: culori.camp, borderRadius: raze.mic, height: 56, width: 68 },
  text: { flex: 1, gap: 3 },
  nume: { color: culori.text, fontSize: 14, fontWeight: '700', lineHeight: 18 },
  sub: { color: culori.textSecundar, fontSize: 11.5 },
});
