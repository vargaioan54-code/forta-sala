import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { scrie, useDepozit } from '@/date/depozit';
import { filtreaza, urlPoza } from '@/date/exercitii';
import { ECHIPAMENTE, GRUPE, NIVELURI, NUME_ECHIPAMENT, NUME_NIVEL } from '@/date/taxonomie';
import { EchipamentId, Exercitiu, GrupaId, Nivel } from '@/date/tipuri';
import { culori, raze, spatii, text as T } from '@/tema';
import { Chip, Gol } from '@/ui';

export default function Exercitii() {
  const router = useRouter();
  const { date, reincarca } = useDepozit((d) => d.favorite);
  useFocusEffect(useCallback(() => reincarca(), [reincarca]));
  // `date ?? []` ar produce un array nou la fiecare render și ar invalida
  // degeaba useMemo-ul listei filtrate (155 de exerciții).
  const favorite = useMemo(() => date ?? [], [date]);

  const [cautare, setCautare] = useState('');
  const [grupa, setGrupa] = useState<GrupaId | null>(null);
  const [echipament, setEchipament] = useState<EchipamentId | null>(null);
  const [nivel, setNivel] = useState<Nivel | null>(null);
  const [doarFavorite, setDoarFavorite] = useState(false);
  const [filtreDeschise, setFiltreDeschise] = useState(false);

  const lista = useMemo(
    () => filtreaza({ cautare, grupa, echipament, nivel, doarFavorite, favorite }),
    [cautare, grupa, echipament, nivel, doarFavorite, favorite],
  );

  const comutaFavorit = (id: string) =>
    scrie((d) => ({
      ...d,
      favorite: d.favorite.includes(id)
        ? d.favorite.filter((x) => x !== id)
        : [...d.favorite, id],
    })).then(() => reincarca());

  const filtreActive =
    (grupa ? 1 : 0) + (echipament ? 1 : 0) + (nivel ? 1 : 0) + (doarFavorite ? 1 : 0);

  const randeaza = ({ item }: { item: Exercitiu }) => (
    <Pressable
      onPress={() => router.push(`/exercitiu/${item.id}`)}
      style={({ pressed }) => [st.rand, pressed && { opacity: 0.7 }]}>
      <Image
        source={{ uri: urlPoza(item.poze[0]) }}
        style={st.poza}
        contentFit="cover"
        transition={150}
        cachePolicy="disk"
        recyclingKey={item.id}
      />
      <View style={st.randText}>
        <Text style={st.randTitlu} numberOfLines={2}>
          {item.nume}
        </Text>
        <Text style={st.randSub} numberOfLines={1}>
          {GRUPE.find((g) => g.id === item.grupa)?.nume} · {NUME_ECHIPAMENT[item.echipament]}
        </Text>
        <View style={st.randEtichete}>
          <Text style={st.mini}>{NUME_NIVEL[item.nivel]}</Text>
          <Text style={st.mini}>{item.mecanica === 'compus' ? 'Compus' : 'Izolare'}</Text>
        </View>
      </View>
      <Pressable onPress={() => comutaFavorit(item.id)} hitSlop={10} style={st.stea}>
        <Ionicons
          name={favorite.includes(item.id) ? 'star' : 'star-outline'}
          size={19}
          color={favorite.includes(item.id) ? culori.accent : culori.textTertiar}
        />
      </Pressable>
    </Pressable>
  );

  return (
    <SafeAreaView style={st.ecran} edges={['top']}>
      <View style={st.antet}>
        <Text style={st.titlu}>Exerciții</Text>
        <Pressable onPress={() => router.push('/harta')} hitSlop={8} style={st.iconaButon}>
          <Ionicons name="body-outline" size={20} color={culori.text} />
        </Pressable>
      </View>

      <View style={st.cautareRand}>
        <View style={st.cautareCutie}>
          <Ionicons name="search" size={17} color={culori.textTertiar} />
          <TextInput
            value={cautare}
            onChangeText={setCautare}
            placeholder="Caută exercițiu, mușchi, echipament"
            placeholderTextColor={culori.textTertiar}
            style={st.cautareInput}
          />
          {cautare ? (
            <Pressable onPress={() => setCautare('')} hitSlop={8}>
              <Ionicons name="close-circle" size={17} color={culori.textTertiar} />
            </Pressable>
          ) : null}
        </View>
        <Pressable
          onPress={() => setFiltreDeschise((v) => !v)}
          style={[st.filtruButon, filtreActive > 0 && st.filtruButonActiv]}>
          <Ionicons
            name="options-outline"
            size={19}
            color={filtreActive > 0 ? culori.peAccent : culori.text}
          />
          {filtreActive > 0 ? <Text style={st.filtruNumar}>{filtreActive}</Text> : null}
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={st.grupeBara}
        contentContainerStyle={st.grupeRand}>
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

      {filtreDeschise ? (
        <View style={st.filtre}>
          <Text style={st.filtruEticheta}>Echipament</Text>
          <View style={st.filtruGrila}>
            {ECHIPAMENTE.map((e) => (
              <Chip
                key={e.id}
                titlu={e.nume}
                activ={echipament === e.id}
                onPress={() => setEchipament(echipament === e.id ? null : e.id)}
              />
            ))}
          </View>
          <Text style={st.filtruEticheta}>Nivel</Text>
          <View style={st.filtruGrila}>
            {NIVELURI.map((n) => (
              <Chip
                key={n.id}
                titlu={n.nume}
                activ={nivel === n.id}
                onPress={() => setNivel(nivel === n.id ? null : n.id)}
              />
            ))}
          </View>
          <View style={st.filtruGrila}>
            <Chip
              titlu="Doar favorite"
              activ={doarFavorite}
              onPress={() => setDoarFavorite((v) => !v)}
            />
            {filtreActive > 0 ? (
              <Pressable
                onPress={() => {
                  setGrupa(null);
                  setEchipament(null);
                  setNivel(null);
                  setDoarFavorite(false);
                }}
                style={st.sterge}>
                <Text style={st.stergeText}>Șterge filtrele</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      ) : null}

      <Text style={st.numar}>
        {lista.length} {lista.length === 1 ? 'exercițiu' : 'exerciții'}
      </Text>

      <FlatList
        data={lista}
        keyExtractor={(e) => e.id}
        renderItem={randeaza}
        contentContainerStyle={st.lista}
        showsVerticalScrollIndicator={false}
        initialNumToRender={10}
        windowSize={7}
        ListEmptyComponent={
          <Gol
            icona="search-outline"
            titlu="Niciun rezultat"
            mesaj="Încearcă alt termen sau renunță la unele filtre."
          />
        }
      />
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  ecran: { backgroundColor: culori.fundal, flex: 1 },
  antet: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spatii.l,
    paddingVertical: spatii.m,
  },
  titlu: { ...T.titluMare },
  iconaButon: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.pastila,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },

  cautareRand: {
    flexDirection: 'row',
    gap: spatii.s,
    paddingBottom: spatii.m,
    paddingHorizontal: spatii.l,
  },
  cautareCutie: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.mediu,
    flex: 1,
    flexDirection: 'row',
    gap: spatii.s,
    paddingHorizontal: spatii.m,
  },
  cautareInput: {
    color: culori.text,
    flex: 1,
    fontSize: 14.5,
    paddingVertical: 12,
  },
  filtruButon: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.mediu,
    flexDirection: 'row',
    gap: 4,
    justifyContent: 'center',
    paddingHorizontal: 13,
  },
  filtruButonActiv: { backgroundColor: culori.accent },
  filtruNumar: { color: culori.peAccent, fontSize: 12, fontWeight: '800' },

  // flexGrow/Shrink 0 — altfel bara orizontală se turtește într-un container coloană
  grupeBara: { flexGrow: 0, flexShrink: 0 },
  grupeRand: { gap: spatii.s, paddingHorizontal: spatii.l },

  filtre: { gap: spatii.s, paddingHorizontal: spatii.l, paddingTop: spatii.m },
  filtruEticheta: { color: culori.textSecundar, fontSize: 12, fontWeight: '700' },
  filtruGrila: { flexDirection: 'row', flexWrap: 'wrap', gap: spatii.s },
  sterge: { justifyContent: 'center', paddingHorizontal: spatii.s },
  stergeText: { color: culori.eroare, fontSize: 13, fontWeight: '700' },

  numar: {
    color: culori.textTertiar,
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: spatii.l,
    paddingTop: spatii.m,
  },

  lista: { gap: spatii.s, padding: spatii.l, paddingBottom: spatii.xxl },
  rand: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.mare,
    flexDirection: 'row',
    gap: spatii.m,
    padding: spatii.s,
    paddingRight: spatii.m,
  },
  poza: {
    backgroundColor: culori.camp,
    borderRadius: raze.mic,
    height: 64,
    width: 76,
  },
  randText: { flex: 1, gap: 3 },
  randTitlu: { color: culori.text, fontSize: 14.5, fontWeight: '700', lineHeight: 19 },
  randSub: { color: culori.textSecundar, fontSize: 12 },
  randEtichete: { flexDirection: 'row', gap: 6, marginTop: 2 },
  mini: {
    backgroundColor: culori.camp,
    borderRadius: 6,
    color: culori.textTertiar,
    fontSize: 10.5,
    fontWeight: '700',
    overflow: 'hidden',
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  stea: { padding: 4 },
});
