import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { C, R } from '@/constants/culori';
import { EXERCITII, Exercitiu, normalizeaza, urlPoza } from '@/data/exercitii';
import { ECHIPAMENT, GRUPE, MUSCHI, NIVEL, ro } from '@/data/taxonomy';

const INDEX_CAUTARE = new Map(
  EXERCITII.map((e) => [
    e.id,
    normalizeaza(
      [
        e.nume,
        ...e.muschiPrimari.map((m) => MUSCHI[m] ?? m),
        ECHIPAMENT[e.echipament] ?? e.echipament,
      ].join(' '),
    ),
  ]),
);

function Rand({ exercitiu, onPress }: { exercitiu: Exercitiu; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [stil.rand, pressed && stil.randApasat]}>
      <Image
        source={urlPoza(exercitiu.poze[0])}
        style={stil.poza}
        contentFit="cover"
        transition={120}
        recyclingKey={exercitiu.id}
        cachePolicy="disk"
      />
      <View style={stil.randText}>
        <Text style={stil.nume} numberOfLines={2}>
          {exercitiu.nume}
        </Text>
        <Text style={stil.meta} numberOfLines={1}>
          {exercitiu.muschiPrimari.map((m) => ro(MUSCHI, m)).join(', ')}
        </Text>
        <View style={stil.etichete}>
          <Text style={stil.eticheta}>{ro(ECHIPAMENT, exercitiu.echipament)}</Text>
          <Text style={stil.eticheta}>{ro(NIVEL, exercitiu.nivel)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

export default function Catalog() {
  const router = useRouter();
  const [cautare, setCautare] = useState('');
  const [grupa, setGrupa] = useState<string | null>(null);

  const rezultate = useMemo(() => {
    const termen = normalizeaza(cautare.trim());
    const muschiGrupa = grupa ? GRUPE.find((g) => g.id === grupa)?.muschi : null;

    return EXERCITII.filter((e) => {
      if (muschiGrupa && !e.muschiPrimari.some((m) => muschiGrupa.includes(m))) {
        return false;
      }
      if (termen && !INDEX_CAUTARE.get(e.id)?.includes(termen)) return false;
      return true;
    });
  }, [cautare, grupa]);

  return (
    <View style={stil.ecran}>
      <View style={stil.cautareCutie}>
        <TextInput
          value={cautare}
          onChangeText={setCautare}
          placeholder="Caută exercițiu, mușchi, echipament"
          placeholderTextColor={C.textSecundar}
          style={stil.cautare}
          autoCorrect={false}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={stil.chipuriBanda}
        contentContainerStyle={stil.chipuri}>
        <Pressable
          onPress={() => setGrupa(null)}
          style={[stil.chip, grupa === null && stil.chipActiv]}>
          <Text style={[stil.chipText, grupa === null && stil.chipTextActiv]}>Toate</Text>
        </Pressable>
        {GRUPE.map((g) => (
          <Pressable
            key={g.id}
            onPress={() => setGrupa(grupa === g.id ? null : g.id)}
            style={[stil.chip, grupa === g.id && stil.chipActiv]}>
            <Text style={[stil.chipText, grupa === g.id && stil.chipTextActiv]}>
              {g.nume}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <Text style={stil.numar}>{rezultate.length} exerciții</Text>

      <FlatList
        data={rezultate}
        keyExtractor={(e) => e.id}
        renderItem={({ item }) => (
          <Rand
            exercitiu={item}
            onPress={() => router.push(`/exercitiu/${item.id}`)}
          />
        )}
        contentContainerStyle={stil.lista}
        initialNumToRender={10}
        windowSize={7}
        removeClippedSubviews
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={stil.gol}>Niciun exercițiu nu se potrivește.</Text>
        }
      />
    </View>
  );
}

const stil = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: C.fundal },
  cautareCutie: { paddingHorizontal: 16, paddingTop: 12 },
  cautare: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.margine,
    borderRadius: R.mediu,
    color: C.text,
    fontSize: 15,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  chipuriBanda: { flexGrow: 0, flexShrink: 0 },
  chipuri: { gap: 8, paddingHorizontal: 16, paddingVertical: 12 },
  chip: {
    backgroundColor: C.card,
    borderColor: C.margine,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  chipActiv: { backgroundColor: C.accent, borderColor: C.accent },
  chipText: { color: C.textSecundar, fontSize: 13, fontWeight: '600' },
  chipTextActiv: { color: '#fff' },
  numar: {
    color: C.textSecundar,
    fontSize: 12,
    paddingBottom: 6,
    paddingHorizontal: 16,
  },
  lista: { paddingBottom: 24, paddingHorizontal: 16 },
  rand: {
    alignItems: 'center',
    backgroundColor: C.card,
    borderColor: C.margine,
    borderRadius: R.mediu,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    marginBottom: 10,
    padding: 10,
  },
  randApasat: { backgroundColor: C.cardApasat },
  poza: {
    backgroundColor: C.cardApasat,
    borderRadius: R.mic,
    height: 68,
    width: 88,
  },
  randText: { flex: 1, gap: 3 },
  nume: { color: C.text, fontSize: 15, fontWeight: '700' },
  meta: { color: C.textSecundar, fontSize: 12.5 },
  etichete: { flexDirection: 'row', gap: 6, marginTop: 2 },
  eticheta: {
    backgroundColor: C.cardApasat,
    borderRadius: 6,
    color: C.textSecundar,
    fontSize: 10.5,
    overflow: 'hidden',
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  gol: { color: C.textSecundar, paddingTop: 40, textAlign: 'center' },
});
