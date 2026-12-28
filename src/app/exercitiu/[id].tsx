import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { scrie, useDepozit } from '@/date/depozit';
import { dupaId, dupaIduri, urlPoza } from '@/date/exercitii';
import { NUME_ECHIPAMENT, NUME_GRUPA, NUME_NIVEL, dataScurta } from '@/date/taxonomie';
import { istoricExercitiu, plural, serieForta } from '@/logica/statistici';
import {
  formatGreutate,
  formatVolum,
  greutateScurta,
  numeUnitate,
  useUnitati,
} from '@/logica/unitati';
import { culori, raze, spatii, text as T } from '@/tema';
import { Buton, Card, Eticheta, Gol } from '@/ui';
import { GraficLinie } from '@/ui/grafice';

export default function DetaliuExercitiu() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const navigatie = useNavigation();
  const [cadru, setCadru] = useState(0);
  const unitati = useUnitati();

  const ex = dupaId(id);
  const { date, reincarca } = useDepozit((d) => ({
    favorite: d.favorite,
    sesiuni: d.sesiuni,
    recorduri: d.recorduri,
  }));

  useEffect(() => {
    if (ex) navigatie.setOptions({ title: '' });
  }, [ex, navigatie]);

  // alternarea între poziția inițială și cea finală = demonstrația mișcării
  useEffect(() => {
    if (!ex || ex.poze.length < 2) return;
    const t = setInterval(() => setCadru((c) => (c + 1) % 2), 1100);
    return () => clearInterval(t);
  }, [ex]);

  const istoric = useMemo(
    () => (date && ex ? istoricExercitiu(date.sesiuni.filter((s) => s.finalizata), ex.id) : []),
    [date, ex],
  );
  const serie = useMemo(
    () =>
      date && ex ? serieForta(date.sesiuni.filter((s) => s.finalizata), ex.id) : [],
    [date, ex],
  );

  const comuta = useCallback(() => {
    if (!ex) return;
    scrie((d) => ({
      ...d,
      favorite: d.favorite.includes(ex.id)
        ? d.favorite.filter((x) => x !== ex.id)
        : [...d.favorite, ex.id],
    })).then(() => reincarca());
  }, [ex, reincarca]);

  if (!ex) {
    return (
      <Gol
        icona="help-circle-outline"
        titlu="Exercițiu inexistent"
        mesaj="Nu am găsit acest exercițiu în bibliotecă."
        actiune={{ titlu: 'Înapoi', onPress: () => router.back() }}
      />
    );
  }

  const favorit = date?.favorite.includes(ex.id) ?? false;
  const record = date?.recorduri.find((r) => r.exercitiuId === ex.id);
  const alternative = dupaIduri(ex.alternative);

  return (
    <ScrollView style={st.ecran} contentContainerStyle={st.continut}>
      <View style={st.demo}>
        <Image
          source={{ uri: urlPoza(ex.poze[Math.min(cadru, ex.poze.length - 1)]) }}
          style={st.demoPoza}
          contentFit="cover"
          transition={320}
          cachePolicy="disk"
        />
        <View style={st.demoEticheta}>
          <Ionicons name="play-circle" size={13} color={culori.accent} />
          <Text style={st.demoEtichetaText}>
            {cadru === 0 ? 'Poziție inițială' : 'Poziție finală'}
          </Text>
        </View>
      </View>

      <View style={st.capRand}>
        <Text style={st.titlu}>{ex.nume}</Text>
        <Pressable onPress={comuta} hitSlop={10} style={st.stea}>
          <Ionicons
            name={favorit ? 'star' : 'star-outline'}
            size={22}
            color={favorit ? culori.accent : culori.textSecundar}
          />
        </Pressable>
      </View>

      <View style={st.etichete}>
        <Eticheta titlu={NUME_ECHIPAMENT[ex.echipament]} />
        <Eticheta titlu={NUME_NIVEL[ex.nivel]} />
        <Eticheta titlu={ex.mecanica === 'compus' ? 'Compus' : 'Izolare'} />
      </View>

      <Card style={st.sectiune}>
        <Text style={st.sectiuneTitlu}>Mușchi lucrați</Text>
        <Text style={st.eticheta}>Principali</Text>
        <View style={st.etichete}>
          {ex.muschiPrimari.map((g) => (
            <Eticheta key={g} titlu={NUME_GRUPA[g]} ton="accent" />
          ))}
        </View>
        {ex.muschiSecundari.length > 0 ? (
          <>
            <Text style={st.eticheta}>Secundari</Text>
            <View style={st.etichete}>
              {ex.muschiSecundari.map((g) => (
                <Eticheta key={g} titlu={NUME_GRUPA[g]} />
              ))}
            </View>
          </>
        ) : null}
      </Card>

      <View style={st.douaPoze}>
        {ex.poze.slice(0, 2).map((p, i) => (
          <View key={p} style={st.pozaCutie}>
            <Image
              source={{ uri: urlPoza(p) }}
              style={st.poza}
              contentFit="cover"
              cachePolicy="disk"
            />
            <Text style={st.pozaEticheta}>{i === 0 ? '1. Start' : '2. Final'}</Text>
            <Text style={st.pozaDesc}>{i === 0 ? ex.pozitieInitiala : ex.pozitieFinala}</Text>
          </View>
        ))}
      </View>

      <Card style={st.sectiune}>
        <Text style={st.sectiuneTitlu}>Instrucțiuni pas cu pas</Text>
        {ex.pasi.map((p, i) => (
          <View key={i} style={st.pasRand}>
            <Text style={st.pasNumar}>{i + 1}</Text>
            <Text style={st.pasText}>{p}</Text>
          </View>
        ))}
      </Card>

      <Card style={st.sectiune}>
        <View style={st.iconaRand}>
          <Ionicons name="construct-outline" size={17} color={culori.accent} />
          <Text style={st.sectiuneTitlu}>Tehnică</Text>
        </View>
        <Text style={st.paragraf}>{ex.tehnica}</Text>
      </Card>

      <Card style={st.sectiune}>
        <View style={st.iconaRand}>
          <Ionicons name="pulse-outline" size={17} color={culori.accent} />
          <Text style={st.sectiuneTitlu}>Respirație</Text>
        </View>
        <Text style={st.paragraf}>{ex.respiratie}</Text>
      </Card>

      <Card style={st.sectiune}>
        <View style={st.iconaRand}>
          <Ionicons name="warning-outline" size={17} color={culori.avertisment} />
          <Text style={st.sectiuneTitlu}>Greșeli frecvente</Text>
        </View>
        {ex.greseli.map((g, i) => (
          <View key={i} style={st.bulinaRand}>
            <View style={st.bulina} />
            <Text style={st.pasText}>{g}</Text>
          </View>
        ))}
      </Card>

      <Card style={[st.sectiune, st.siguranta]}>
        <View style={st.iconaRand}>
          <Ionicons name="shield-checkmark-outline" size={17} color={culori.accent} />
          <Text style={st.sectiuneTitlu}>Siguranță</Text>
        </View>
        <Text style={st.paragraf}>{ex.siguranta}</Text>
      </Card>

      {istoric.length > 0 ? (
        <Card style={st.sectiune}>
          <Text style={st.sectiuneTitlu}>Evoluția ta</Text>
          {record ? (
            <View style={st.recordRand}>
              <Ionicons name="trophy" size={16} color={culori.accent} />
              <Text style={st.recordText}>
                Record: {greutateScurta(record.greutate, unitati)} {numeUnitate(unitati)} ×{' '}
                {record.repetari} ({dataScurta(record.data)})
              </Text>
            </View>
          ) : null}
          <GraficLinie puncte={serie} formateaza={(v) => formatGreutate(v, unitati)} />
          {[...istoric]
            .reverse()
            .slice(0, 6)
            .map((h) => (
              <Pressable
                key={h.sesiuneId}
                onPress={() => router.push({ pathname: '/rezumat/[id]', params: { id: h.sesiuneId } })}
                style={st.istoricRand}>
                <Text style={st.istoricData}>{dataScurta(h.data)}</Text>
                <Text style={st.istoricDetaliu}>
                  {plural(h.seturi, 'serie', 'serii')} · max{' '}
                  {greutateScurta(h.celMaiGreu, unitati)} {numeUnitate(unitati)}
                </Text>
                <Text style={st.istoricVolum}>{formatVolum(h.volum, unitati)}</Text>
              </Pressable>
            ))}
        </Card>
      ) : null}

      {alternative.length > 0 ? (
        <Card style={st.sectiune}>
          <Text style={st.sectiuneTitlu}>Alternative</Text>
          {alternative.map((a) => (
            <Pressable
              key={a.id}
              onPress={() => router.push(`/exercitiu/${a.id}`)}
              style={st.altRand}>
              <Image
                source={{ uri: urlPoza(a.poze[0]) }}
                style={st.altPoza}
                contentFit="cover"
                cachePolicy="disk"
              />
              <View style={st.flex}>
                <Text style={st.altNume} numberOfLines={1}>
                  {a.nume}
                </Text>
                <Text style={st.altSub}>{NUME_ECHIPAMENT[a.echipament]}</Text>
              </View>
              <Ionicons name="chevron-forward" size={17} color={culori.textTertiar} />
            </Pressable>
          ))}
        </Card>
      ) : null}

      <Buton
        titlu="Antrenează acest exercițiu"
        icona="play"
        onPress={() => router.push({ pathname: '/antrenament', params: { liber: '1' } })}
      />
    </ScrollView>
  );
}

const st = StyleSheet.create({
  ecran: { backgroundColor: culori.fundal, flex: 1 },
  continut: { gap: spatii.m, padding: spatii.l, paddingBottom: spatii.xxl },
  flex: { flex: 1 },

  demo: { borderRadius: raze.mare, overflow: 'hidden' },
  demoPoza: { backgroundColor: culori.camp, height: 230, width: '100%' },
  demoEticheta: {
    alignItems: 'center',
    backgroundColor: culori.suprapunere,
    borderRadius: raze.pastila,
    bottom: spatii.m,
    flexDirection: 'row',
    gap: 5,
    left: spatii.m,
    paddingHorizontal: 11,
    paddingVertical: 6,
    position: 'absolute',
  },
  demoEtichetaText: { color: culori.text, fontSize: 11.5, fontWeight: '700' },

  capRand: { alignItems: 'flex-start', flexDirection: 'row', gap: spatii.m },
  titlu: { ...T.titluMare, flex: 1 },
  stea: { padding: 3 },
  etichete: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },

  sectiune: { gap: spatii.s },
  sectiuneTitlu: { ...T.sectiune },
  eticheta: {
    color: culori.textTertiar,
    fontSize: 11,
    fontWeight: '700',
    marginTop: spatii.xs,
  },
  iconaRand: { alignItems: 'center', flexDirection: 'row', gap: spatii.s },
  paragraf: { color: culori.textSecundar, fontSize: 13.5, lineHeight: 20 },

  douaPoze: { flexDirection: 'row', gap: spatii.s },
  pozaCutie: { flex: 1, gap: 5 },
  poza: {
    backgroundColor: culori.camp,
    borderRadius: raze.mediu,
    height: 124,
    width: '100%',
  },
  pozaEticheta: { color: culori.accent, fontSize: 11, fontWeight: '800' },
  pozaDesc: { color: culori.textSecundar, fontSize: 11.5, lineHeight: 16 },

  pasRand: { flexDirection: 'row', gap: spatii.s },
  pasNumar: {
    backgroundColor: culori.accentStins,
    borderRadius: raze.pastila,
    color: culori.accent,
    fontSize: 11,
    fontWeight: '800',
    height: 20,
    lineHeight: 20,
    overflow: 'hidden',
    textAlign: 'center',
    width: 20,
  },
  pasText: { color: culori.textSecundar, flex: 1, fontSize: 13.5, lineHeight: 19 },
  bulinaRand: { flexDirection: 'row', gap: spatii.s, paddingLeft: 4 },
  bulina: {
    backgroundColor: culori.avertisment,
    borderRadius: 3,
    height: 6,
    marginTop: 7,
    width: 6,
  },
  siguranta: { backgroundColor: culori.accentStins },

  recordRand: { alignItems: 'center', flexDirection: 'row', gap: spatii.s },
  recordText: { color: culori.accent, fontSize: 13, fontWeight: '700' },
  istoricRand: {
    alignItems: 'center',
    borderTopColor: culori.margine,
    borderTopWidth: 1,
    flexDirection: 'row',
    paddingVertical: spatii.s,
  },
  istoricData: { color: culori.text, fontSize: 12.5, fontWeight: '700', width: 64 },
  istoricDetaliu: { color: culori.textSecundar, flex: 1, fontSize: 12 },
  istoricVolum: { color: culori.accent, fontSize: 12.5, fontWeight: '700' },

  altRand: {
    alignItems: 'center',
    borderTopColor: culori.margine,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: spatii.m,
    paddingVertical: spatii.s,
  },
  altPoza: { backgroundColor: culori.camp, borderRadius: raze.mic, height: 46, width: 56 },
  altNume: { color: culori.text, fontSize: 13.5, fontWeight: '700' },
  altSub: { color: culori.textSecundar, fontSize: 11.5, marginTop: 2 },
});
