import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { dataISO, useDepozit } from '@/date/depozit';
import { EXERCITII, dupaId } from '@/date/exercitii';
import { LUNI_SCURT, NUME_GRUPA, ZILE_SCURT, dataScurta, ziISO } from '@/date/taxonomie';
import { formatMinute } from '@/logica/sesiune';
import {
  PERIOADE,
  Perioada,
  formatNumar,
  frecventaSaptamanala,
  inPerioada,
  rezumat,
  serieForta,
  serieVolum,
  volumPeGrupa,
  volumPeZile,
  zileActive,
} from '@/logica/statistici';
import {
  formatGreutate,
  formatVolum,
  greutateScurta,
  numeUnitate,
  useUnitati,
} from '@/logica/unitati';
import { culori, raze, spatii, text as T } from '@/tema';
import { Card, Chip, Gol, Incarcare, Segmentat } from '@/ui';
import { BareOrizontale, GraficBare, GraficLinie } from '@/ui/grafice';

export default function Progres() {
  const router = useRouter();
  const { date, gata, reincarca } = useDepozit((d) => ({
    sesiuni: d.sesiuni,
    recorduri: d.recorduri,
  }));
  useFocusEffect(useCallback(() => reincarca(), [reincarca]));

  const unitati = useUnitati();
  const [perioada, setPerioada] = useState<Perioada>('30');
  const [exercitiuForta, setExercitiuForta] = useState<string | null>(null);

  const finalizate = useMemo(
    () => (date?.sesiuni ?? []).filter((s) => s.finalizata),
    [date],
  );
  const feliate = useMemo(() => inPerioada(finalizate, perioada), [finalizate, perioada]);
  const r = useMemo(() => rezumat(feliate), [feliate]);

  const exercitiiFacute = useMemo(() => {
    const set = new Set<string>();
    for (const s of finalizate) for (const e of s.exercitii) set.add(e.exercitiuId);
    return EXERCITII.filter((e) => set.has(e.id));
  }, [finalizate]);

  const serie = useMemo(
    () => serieForta(feliate, exercitiuForta ?? undefined),
    [feliate, exercitiuForta],
  );

  const zileGrafic = perioada === '7' ? 7 : perioada === '30' ? 14 : 0;
  const volumSerie = useMemo(
    () => (zileGrafic ? volumPeZile(feliate, zileGrafic) : serieVolum(feliate)),
    [feliate, zileGrafic],
  );
  const etichetaBare = useMemo(
    () =>
      volumSerie.map((p) => {
        const [a, l, z] = p.data.split('-').map(Number);
        const d = new Date(a, l - 1, z);
        return zileGrafic ? ZILE_SCURT[ziISO(d) - 1] : `${z}`;
      }),
    [volumSerie, zileGrafic],
  );

  const grupe = useMemo(() => volumPeGrupa(feliate), [feliate]);
  const active = useMemo(() => zileActive(finalizate), [finalizate]);

  if (!gata || !date) return <Incarcare />;

  if (finalizate.length === 0) {
    return (
      <SafeAreaView style={st.ecran} edges={['top']}>
        <Text style={st.titlu}>Progres</Text>
        <Gol
          icona="stats-chart-outline"
          titlu="Niciun antrenament încă"
          mesaj="Graficele se construiesc din antrenamentele tale reale. Termină primul antrenament și apar aici."
          actiune={{ titlu: 'Mergi la Acasă', onPress: () => router.push('/') }}
        />
      </SafeAreaView>
    );
  }

  const cifre = [
    { v: formatNumar(r.antrenamente), e: 'antrenamente', i: 'barbell-outline' as const },
    { v: formatVolum(r.volum, unitati), e: 'volum total', i: 'layers-outline' as const },
    { v: formatNumar(r.seturi), e: 'seturi', i: 'repeat-outline' as const },
    { v: formatNumar(r.repetari), e: 'repetări', i: 'pulse-outline' as const },
    { v: formatMinute(r.minute * 60), e: 'la sală', i: 'time-outline' as const },
    {
      v: `${frecventaSaptamanala(feliate)}/săpt`,
      e: 'frecvență',
      i: 'calendar-outline' as const,
    },
  ];

  return (
    <SafeAreaView style={st.ecran} edges={['top']}>
      <ScrollView contentContainerStyle={st.continut} showsVerticalScrollIndicator={false}>
        <View style={st.antet}>
          <Text style={st.titlu}>Progres</Text>
          <Pressable onPress={() => router.push('/istoric')} hitSlop={8} style={st.iconaButon}>
            <Ionicons name="time-outline" size={20} color={culori.text} />
          </Pressable>
        </View>

        <Segmentat optiuni={PERIOADE} valoare={perioada} onSchimba={setPerioada} />

        <View style={st.grilaCifre}>
          {cifre.map((c) => (
            <Card key={c.e} style={st.cifraCard}>
              <Ionicons name={c.i} size={17} color={culori.accent} />
              <Text style={st.cifraValoare}>{c.v}</Text>
              <Text style={st.cifraEticheta}>{c.e}</Text>
            </Card>
          ))}
        </View>

        <Card style={st.sectiuneCard}>
          <Text style={st.sectiuneTitlu}>Evoluția forței</Text>
          <Text style={st.sectiuneSub}>
            1RM estimat (Epley) — cel mai bun set din fiecare antrenament
          </Text>
          <GraficLinie puncte={serie} formateaza={(v) => formatGreutate(v, unitati)} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={st.chipuri}>
            <Chip
              titlu="Toate"
              activ={!exercitiuForta}
              onPress={() => setExercitiuForta(null)}
            />
            {exercitiiFacute.map((e) => (
              <Chip
                key={e.id}
                titlu={e.nume}
                activ={exercitiuForta === e.id}
                onPress={() => setExercitiuForta(exercitiuForta === e.id ? null : e.id)}
              />
            ))}
          </ScrollView>
        </Card>

        <Card style={st.sectiuneCard}>
          <Text style={st.sectiuneTitlu}>Volum</Text>
          <Text style={st.sectiuneSub}>
            {zileGrafic ? `Ultimele ${zileGrafic} zile` : 'Pe antrenament'}
          </Text>
          <GraficBare
            puncte={volumSerie}
            etichete={etichetaBare}
            formateaza={(v) => formatVolum(v, unitati)}
          />
        </Card>

        <Card style={st.sectiuneCard}>
          <Text style={st.sectiuneTitlu}>Volum pe grupe musculare</Text>
          <BareOrizontale
            randuri={grupe.map((g) => ({ eticheta: NUME_GRUPA[g.grupa], valoare: g.volum }))}
            formateaza={(v) => formatVolum(v, unitati)}
          />
        </Card>

        <Card style={st.sectiuneCard}>
          <View style={st.capRand}>
            <Text style={st.sectiuneTitlu}>Recorduri personale</Text>
            <Pressable onPress={() => router.push('/recorduri')} hitSlop={8}>
              <Text style={st.link}>Vezi toate</Text>
            </Pressable>
          </View>
          {date.recorduri.length === 0 ? (
            <Text style={st.sectiuneSub}>Încă niciun record înregistrat.</Text>
          ) : (
            [...date.recorduri]
              .sort((a, b) => b.data.localeCompare(a.data))
              .slice(0, 4)
              .map((pr) => (
                <Pressable
                  key={pr.exercitiuId}
                  onPress={() => router.push(`/exercitiu/${pr.exercitiuId}`)}
                  style={st.prRand}>
                  <View style={st.prCerc}>
                    <Ionicons name="trophy" size={15} color={culori.accent} />
                  </View>
                  <View style={st.flex}>
                    <Text style={st.prNume} numberOfLines={1}>
                      {dupaId(pr.exercitiuId)?.nume ?? pr.nume}
                    </Text>
                    <Text style={st.prSub}>
                      {greutateScurta(pr.greutate, unitati)} {numeUnitate(unitati)} ×{' '}
                      {pr.repetari} · {dataScurta(pr.data)}
                    </Text>
                  </View>
                  <Text style={st.prValoare}>{formatGreutate(pr.volum1RM, unitati)}</Text>
                </Pressable>
              ))
          )}
        </Card>

        <Card style={st.sectiuneCard}>
          <Text style={st.sectiuneTitlu}>Calendar de activitate</Text>
          <Calendar active={active} />
        </Card>

        <Card style={st.sectiuneCard}>
          <View style={st.capRand}>
            <Text style={st.sectiuneTitlu}>Măsurători corporale</Text>
            <Pressable onPress={() => router.push('/masuratori')} hitSlop={8}>
              <Text style={st.link}>Gestionează</Text>
            </Pressable>
          </View>
          <Text style={st.sectiuneSub}>
            Opțional. Greutate, circumferințe și poze de progres, stocate doar local.
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function Calendar({ active }: { active: Set<string> }) {
  const [deplasare, setDeplasare] = useState(0);
  const azi = new Date();
  const luna = new Date(azi.getFullYear(), azi.getMonth() + deplasare, 1);
  const anul = luna.getFullYear();
  const lunaIdx = luna.getMonth();
  const zileInLuna = new Date(anul, lunaIdx + 1, 0).getDate();
  const golGoale = ziISO(luna) - 1;

  return (
    <View style={st.cal}>
      <View style={st.calAntet}>
        <Pressable onPress={() => setDeplasare((d) => d - 1)} hitSlop={10}>
          <Ionicons name="chevron-back" size={18} color={culori.textSecundar} />
        </Pressable>
        <Text style={st.calLuna}>
          {LUNI_SCURT[lunaIdx].replace('.', '')} {anul}
        </Text>
        <Pressable
          onPress={() => setDeplasare((d) => Math.min(0, d + 1))}
          hitSlop={10}
          disabled={deplasare >= 0}>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={deplasare >= 0 ? culori.textTertiar : culori.textSecundar}
          />
        </Pressable>
      </View>
      <View style={st.calRand}>
        {ZILE_SCURT.map((z, i) => (
          <Text key={i} style={st.calLitera}>
            {z}
          </Text>
        ))}
      </View>
      <View style={st.calGrila}>
        {Array.from({ length: golGoale }, (_, i) => (
          <View key={`g${i}`} style={st.calCelula} />
        ))}
        {Array.from({ length: zileInLuna }, (_, i) => {
          const d = new Date(anul, lunaIdx, i + 1);
          const iso = dataISO(d);
          const facut = active.has(iso);
          const esteAzi = iso === dataISO(azi);
          return (
            <View key={iso} style={st.calCelula}>
              <View style={[st.calPunct, facut && st.calPunctPlin, esteAzi && st.calAzi]}>
                <Text style={[st.calZi, facut && st.calZiPlin]}>{i + 1}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  ecran: { backgroundColor: culori.fundal, flex: 1 },
  continut: { gap: spatii.m, padding: spatii.l, paddingBottom: spatii.xxl },
  flex: { flex: 1 },

  antet: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  titlu: { ...T.titluMare, paddingHorizontal: spatii.l, paddingVertical: spatii.m },
  iconaButon: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.pastila,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },

  grilaCifre: { flexDirection: 'row', flexWrap: 'wrap', gap: spatii.s },
  cifraCard: { gap: 5, padding: spatii.m, width: '31.6%' },
  cifraValoare: { color: culori.text, fontSize: 15, fontWeight: '800' },
  cifraEticheta: { color: culori.textTertiar, fontSize: 10.5, fontWeight: '600' },

  sectiuneCard: { gap: spatii.s },
  sectiuneTitlu: { ...T.sectiune },
  sectiuneSub: { color: culori.textSecundar, fontSize: 12.5, lineHeight: 17 },
  capRand: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  link: { color: culori.accent, fontSize: 12.5, fontWeight: '700' },
  chipuri: { gap: spatii.s, paddingTop: spatii.s },

  prRand: { alignItems: 'center', flexDirection: 'row', gap: spatii.m, paddingVertical: 7 },
  prCerc: {
    alignItems: 'center',
    backgroundColor: culori.accentStins,
    borderRadius: raze.pastila,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  prNume: { color: culori.text, fontSize: 13.5, fontWeight: '700' },
  prSub: { color: culori.textSecundar, fontSize: 11.5, marginTop: 2 },
  prValoare: { color: culori.accent, fontSize: 14, fontWeight: '800' },

  cal: { gap: spatii.s },
  calAntet: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spatii.xs,
  },
  calLuna: { color: culori.text, fontSize: 13.5, fontWeight: '800' },
  calRand: { flexDirection: 'row' },
  calLitera: {
    color: culori.textTertiar,
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
    width: `${100 / 7}%`,
  },
  calGrila: { flexDirection: 'row', flexWrap: 'wrap' },
  calCelula: { alignItems: 'center', paddingVertical: 2.5, width: `${100 / 7}%` },
  calPunct: {
    alignItems: 'center',
    backgroundColor: culori.camp,
    borderRadius: raze.mic,
    height: 28,
    justifyContent: 'center',
    width: 28,
  },
  calPunctPlin: { backgroundColor: culori.accent },
  calAzi: { borderColor: culori.accent, borderWidth: 1.5 },
  calZi: { color: culori.textTertiar, fontSize: 11, fontWeight: '700' },
  calZiPlin: { color: culori.peAccent },
});
