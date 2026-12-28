import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useDepozit } from '@/date/depozit';
import { filtreaza, urlPoza } from '@/date/exercitii';
import { GRUPE, NUME_ECHIPAMENT, NUME_GRUPA, NUME_NIVEL } from '@/date/taxonomie';
import { EchipamentId, GrupaId, Nivel } from '@/date/tipuri';
import { volumPeGrupa } from '@/logica/statistici';
import { formatVolum, useUnitati } from '@/logica/unitati';
import { culori, raze, spatii, text } from '@/tema';
import { Chip, Gol, Segmentat } from '@/ui';
import { Corp, Fata } from '@/ui/corp';

const GENERALE: GrupaId[] = ['cardio', 'mobilitate', 'incalzire'];

export default function Harta() {
  const router = useRouter();
  const { date } = useDepozit((d) => ({ sesiuni: d.sesiuni, favorite: d.favorite }));

  const unitati = useUnitati();
  const [fata, setFata] = useState<Fata>('fata');
  const [grupa, setGrupa] = useState<GrupaId | null>(null);
  const [echipament, setEchipament] = useState<EchipamentId | null>(null);
  const [nivel, setNivel] = useState<Nivel | null>(null);

  const intensitate = useMemo(() => {
    const sesiuni = (date?.sesiuni ?? []).filter((s) => s.finalizata);
    const volume = volumPeGrupa(sesiuni);
    const maxim = volume[0]?.volum ?? 0;
    if (maxim === 0) return undefined;
    return Object.fromEntries(volume.map((v) => [v.grupa, v.volum / maxim])) as Partial<
      Record<GrupaId, number>
    >;
  }, [date?.sesiuni]);

  const volumGrupa = useMemo(() => {
    if (!grupa) return 0;
    const sesiuni = (date?.sesiuni ?? []).filter((s) => s.finalizata);
    return volumPeGrupa(sesiuni).find((v) => v.grupa === grupa)?.volum ?? 0;
  }, [date?.sesiuni, grupa]);

  const exercitii = useMemo(
    () => (grupa ? filtreaza({ grupa, echipament, nivel }) : []),
    [grupa, echipament, nivel],
  );

  const echipamentePosibile = useMemo(() => {
    if (!grupa) return [];
    return [...new Set(filtreaza({ grupa }).map((e) => e.echipament))];
  }, [grupa]);

  const alege = (g: GrupaId) => {
    setGrupa((p) => (p === g ? null : g));
    setEchipament(null);
    setNivel(null);
  };

  return (
    <ScrollView style={st.ecran} contentContainerStyle={st.continut}>
      <Segmentat<Fata>
        optiuni={[
          { valoare: 'fata', eticheta: 'Față' },
          { valoare: 'spate', eticheta: 'Spate' },
        ]}
        valoare={fata}
        onSchimba={(v) => {
          setFata(v);
          setGrupa(null);
        }}
      />

      <View style={st.scena}>
        <Corp fata={fata} selectata={grupa} intensitate={intensitate} onApasa={alege} />
        {intensitate && (
          <View style={st.legenda}>
            <Text style={st.legendaText}>Mai închis = antrenat mai puțin</Text>
            <View style={st.gradient}>
              {/* aceleași opacități ca pe desen: 0.35 la zero antrenamente, 1 la maxim */}
              {[0.35, 0.51, 0.68, 0.84, 1].map((o) => (
                <View
                  key={o}
                  style={[st.gradientCelula, { backgroundColor: culori.cardRidicat, opacity: o }]}
                />
              ))}
            </View>
          </View>
        )}
      </View>

      <Text style={st.hint}>
        {grupa
          ? 'Apasă din nou pe grupă pentru a deselecta.'
          : 'Apasă pe o grupă musculară din desen sau alege din lista de mai jos.'}
      </Text>

      <View style={st.listaGrupe}>
        {GRUPE.filter((g) => !GENERALE.includes(g.id)).map((g) => (
          <Chip key={g.id} titlu={g.nume} activ={grupa === g.id} onPress={() => alege(g.id)} />
        ))}
      </View>

      <View style={st.generale}>
        <Text style={text.eticheta}>FĂRĂ GRUPĂ ANATOMICĂ</Text>
        <View style={st.listaGrupe}>
          {GENERALE.map((g) => (
            <Chip
              key={g}
              titlu={NUME_GRUPA[g]}
              activ={grupa === g}
              onPress={() => alege(g)}
            />
          ))}
        </View>
      </View>

      {grupa && (
        <View style={st.panou}>
          <View style={st.panouAntet}>
            <View style={{ flex: 1 }}>
              <Text style={st.panouTitlu}>{NUME_GRUPA[grupa]}</Text>
              <Text style={st.panouMeta}>
                {exercitii.length}{' '}
                {exercitii.length === 1 ? 'exercițiu disponibil' : 'exerciții disponibile'}
                {volumGrupa > 0 ? ` · ${formatVolum(volumGrupa, unitati)} ridicate până acum` : ''}
              </Text>
            </View>
            <Pressable onPress={() => setGrupa(null)} hitSlop={12}>
              <Ionicons name="close-circle" size={22} color={culori.textTertiar} />
            </Pressable>
          </View>

          <Text style={st.filtruEticheta}>ECHIPAMENT</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={st.rand}>
            <Chip titlu="Oricare" activ={echipament === null} onPress={() => setEchipament(null)} />
            {echipamentePosibile.map((e) => (
              <Chip
                key={e}
                titlu={NUME_ECHIPAMENT[e]}
                activ={echipament === e}
                onPress={() => setEchipament(echipament === e ? null : e)}
              />
            ))}
          </ScrollView>

          <Text style={st.filtruEticheta}>DIFICULTATE</Text>
          <View style={st.rand}>
            <Chip titlu="Oricare" activ={nivel === null} onPress={() => setNivel(null)} />
            {(['incepator', 'intermediar', 'avansat'] as Nivel[]).map((n) => (
              <Chip
                key={n}
                titlu={NUME_NIVEL[n]}
                activ={nivel === n}
                onPress={() => setNivel(nivel === n ? null : n)}
              />
            ))}
          </View>

          {exercitii.length === 0 ? (
            <Gol
              icona="funnel-outline"
              titlu="Niciun exercițiu"
              mesaj="Combinația de echipament și dificultate nu returnează nimic pentru această grupă."
              actiune={{
                titlu: 'Șterge filtrele',
                onPress: () => {
                  setEchipament(null);
                  setNivel(null);
                },
              }}
            />
          ) : (
            <View style={st.exercitii}>
              {exercitii.map((e) => (
                <Pressable
                  key={e.id}
                  style={st.exercitiu}
                  onPress={() => router.push(`/exercitiu/${e.id}`)}
                >
                  <Image
                    source={{ uri: urlPoza(e.poze[0]) }}
                    style={st.poza}
                    contentFit="cover"
                    cachePolicy="disk"
                    recyclingKey={e.id}
                    transition={150}
                  />
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={st.exNume} numberOfLines={2}>
                      {e.nume}
                    </Text>
                    <Text style={st.exMeta}>
                      {NUME_ECHIPAMENT[e.echipament]} · {NUME_NIVEL[e.nivel]} ·{' '}
                      {e.mecanica === 'compus' ? 'compus' : 'izolare'}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={culori.textTertiar} />
                </Pressable>
              ))}
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: culori.fundal },
  continut: { padding: spatii.l, paddingBottom: spatii.xxl * 2, gap: spatii.m },

  scena: {
    backgroundColor: culori.card,
    borderRadius: raze.mare,
    paddingVertical: spatii.l,
    alignItems: 'center',
    gap: spatii.m,
  },
  legenda: { alignItems: 'center', gap: spatii.xs },
  legendaText: { ...text.eticheta, fontSize: 10 },
  gradient: { flexDirection: 'row', gap: 2 },
  gradientCelula: {
    width: 22,
    height: 6,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: culori.marginePuternica,
  },

  hint: { ...text.mic, fontSize: 12, textAlign: 'center' },
  listaGrupe: { flexDirection: 'row', flexWrap: 'wrap', gap: spatii.s },
  generale: { gap: spatii.s, marginTop: spatii.xs },

  panou: {
    backgroundColor: culori.card,
    borderRadius: raze.mare,
    padding: spatii.l,
    gap: spatii.s,
    marginTop: spatii.s,
  },
  panouAntet: { flexDirection: 'row', alignItems: 'flex-start', gap: spatii.s },
  panouTitlu: { ...text.sectiune },
  panouMeta: { ...text.mic, fontSize: 12 },

  filtruEticheta: { ...text.eticheta, marginTop: spatii.s },
  rand: { flexDirection: 'row', gap: spatii.s, paddingRight: spatii.l },

  exercitii: { gap: spatii.s, marginTop: spatii.s },
  exercitiu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spatii.m,
    backgroundColor: culori.cardRidicat,
    borderRadius: raze.mic,
    padding: spatii.s,
  },
  poza: { width: 44, height: 44, borderRadius: 8, backgroundColor: culori.camp },
  exNume: { ...text.corpTare, fontSize: 14 },
  exMeta: { ...text.mic, fontSize: 11 },
});
