import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { useDepozit } from '@/date/depozit';
import { dupaId, urlPoza } from '@/date/exercitii';
import { NUME_GRUPA, dataScurta } from '@/date/taxonomie';
import { GrupaId, RecordPersonal } from '@/date/tipuri';
import { formatGreutate, greutateScurta, numeUnitate, useUnitati } from '@/logica/unitati';
import { culori, raze, spatii, text } from '@/tema';
import { Chip, Gol, Incarcare } from '@/ui';

export default function Recorduri() {
  const router = useRouter();
  const { date, gata } = useDepozit((d) => d.recorduri);
  const [grupa, setGrupa] = useState<GrupaId | null>(null);

  const toate = useMemo(
    () => [...(date ?? [])].sort((a, b) => b.volum1RM - a.volum1RM),
    [date],
  );

  const grupePrezente = useMemo(() => {
    const set = new Set<GrupaId>();
    for (const r of toate) {
      const ex = dupaId(r.exercitiuId);
      if (ex) set.add(ex.grupa);
    }
    return [...set];
  }, [toate]);

  const afisate = useMemo(
    () =>
      grupa === null
        ? toate
        : toate.filter((r) => dupaId(r.exercitiuId)?.grupa === grupa),
    [toate, grupa],
  );

  if (!gata) return <Incarcare mesaj="Se încarcă recordurile…" />;

  if (toate.length === 0) {
    return (
      <View style={st.ecran}>
        <Gol
          icona="trophy-outline"
          titlu="Niciun record încă"
          mesaj="Recordurile se calculează automat din seturile pe care le finalizezi. Primul tău antrenament îți stabilește punctele de referință."
          actiune={{ titlu: 'Vezi exerciții', onPress: () => router.push('/exercitii') }}
        />
      </View>
    );
  }

  return (
    <FlatList
      style={st.ecran}
      contentContainerStyle={st.continut}
      data={afisate}
      keyExtractor={(r) => r.exercitiuId}
      ListHeaderComponent={
        <View style={st.antet}>
          <Text style={st.explicatie}>
            Recordul e cea mai bună performanță pe fiecare exercițiu, estimată ca 1RM
            (greutatea maximă pentru o singură repetare) după formula Epley.
          </Text>
          {grupePrezente.length > 1 && (
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={[null, ...grupePrezente]}
              keyExtractor={(g) => g ?? 'toate'}
              contentContainerStyle={st.chipuri}
              renderItem={({ item }) => (
                <Chip
                  titlu={item === null ? 'Toate' : NUME_GRUPA[item]}
                  activ={grupa === item}
                  onPress={() => setGrupa(item)}
                />
              )}
            />
          )}
        </View>
      }
      renderItem={({ item, index }) => (
        <Rand
          record={item}
          loc={grupa === null ? index + 1 : null}
          onPress={() => router.push(`/exercitiu/${item.exercitiuId}`)}
        />
      )}
      ItemSeparatorComponent={() => <View style={{ height: spatii.s }} />}
    />
  );
}

function Rand({
  record,
  loc,
  onPress,
}: {
  record: RecordPersonal;
  loc: number | null;
  onPress: () => void;
}) {
  const ex = dupaId(record.exercitiuId);
  const medalie = loc !== null && loc <= 3;
  const unitati = useUnitati();

  return (
    <Pressable style={[st.rand, medalie && st.randTop]} onPress={onPress}>
      {ex?.poze[0] ? (
        <Image
          source={{ uri: urlPoza(ex.poze[0]) }}
          style={st.poza}
          contentFit="cover"
          cachePolicy="disk"
          recyclingKey={ex.id}
          transition={150}
        />
      ) : (
        <View style={[st.poza, st.pozaGoala]}>
          <Ionicons name="barbell-outline" size={20} color={culori.textTertiar} />
        </View>
      )}

      <View style={st.mijloc}>
        <Text style={st.nume} numberOfLines={2}>
          {record.nume}
        </Text>
        <Text style={st.meta}>
          {ex ? NUME_GRUPA[ex.grupa] : 'Exercițiu'} · {dataScurta(record.data)}
        </Text>
      </View>

      <View style={st.valori}>
        <Text style={st.greutate}>
          {greutateScurta(record.greutate, unitati)} {numeUnitate(unitati)} × {record.repetari}
        </Text>
        <Text style={st.unuRM}>1RM ≈ {formatGreutate(record.volum1RM, unitati)}</Text>
      </View>

      {medalie && (
        <View style={st.loc}>
          <Text style={st.locText}>{loc}</Text>
        </View>
      )}
    </Pressable>
  );
}

const st = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: culori.fundal },
  continut: { padding: spatii.l, paddingBottom: spatii.xxl * 2 },
  antet: { gap: spatii.m, marginBottom: spatii.l },
  explicatie: { ...text.mic, lineHeight: 19 },
  chipuri: { gap: spatii.s, paddingRight: spatii.l },

  rand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spatii.m,
    backgroundColor: culori.card,
    borderRadius: raze.mediu,
    padding: spatii.m,
  },
  randTop: { borderWidth: 1, borderColor: culori.accentStins },

  poza: { width: 52, height: 52, borderRadius: raze.mic, backgroundColor: culori.cardRidicat },
  pozaGoala: { alignItems: 'center', justifyContent: 'center' },

  mijloc: { flex: 1, gap: 2 },
  nume: { ...text.corpTare, fontSize: 14 },
  meta: { ...text.mic, fontSize: 12 },

  valori: { alignItems: 'flex-end', gap: 2 },
  greutate: { ...text.corpTare, fontSize: 15, color: culori.accent },
  unuRM: { ...text.mic, fontSize: 11 },

  loc: {
    position: 'absolute',
    top: -6,
    left: -6,
    width: 22,
    height: 22,
    borderRadius: raze.pastila,
    backgroundColor: culori.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locText: { fontSize: 11, fontWeight: '800', color: culori.peAccent },
});
