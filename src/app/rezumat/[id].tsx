import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { citeste, scrie } from '@/date/depozit';
import { dupaId } from '@/date/exercitii';
import { NUME_GRUPA, dataLizibila } from '@/date/taxonomie';
import { GrupaId, RecordPersonal, Sesiune } from '@/date/tipuri';
import { formatMinute, repetariTotale, seturiFinalizate, unuRM, volumSesiune } from '@/logica/sesiune';
import { comparaCuAnterioare, formatNumar, plural } from '@/logica/statistici';
import {
  formatGreutate,
  formatVolum,
  greutateScurta,
  numeUnitate,
  useUnitati,
} from '@/logica/unitati';
import { culori, raze, spatii, text as T } from '@/tema';
import { Buton, Card, Eticheta, Incarcare } from '@/ui';

export default function Rezumat() {
  const router = useRouter();
  const { id, nou } = useLocalSearchParams<{ id: string; nou?: string }>();

  const [sesiune, setSesiune] = useState<Sesiune | null>(null);
  const [toate, setToate] = useState<Sesiune[]>([]);
  const [recorduri, setRecorduri] = useState<RecordPersonal[]>([]);
  const [gata, setGata] = useState(false);

  const [dificultate, setDificultate] = useState<number | null>(null);
  const [energie, setEnergie] = useState<number | null>(null);
  const [notita, setNotita] = useState('');
  const [salvat, setSalvat] = useState(false);
  const unitati = useUnitati();

  useEffect(() => {
    (async () => {
      const d = await citeste();
      const s = d.sesiuni.find((x) => x.id === id) ?? null;
      setSesiune(s);
      setToate(d.sesiuni);
      setRecorduri(d.recorduri.filter((r) => r.sesiuneId === id));
      if (s) {
        setDificultate(s.dificultate);
        setEnergie(s.energie);
        setNotita(s.notita);
      }
      setGata(true);
    })();
  }, [id]);

  const comparatie = useMemo(
    () => (sesiune ? comparaCuAnterioare(sesiune, toate) : null),
    [sesiune, toate],
  );

  const grupe = useMemo(() => {
    if (!sesiune) return [];
    const set = new Set<GrupaId>();
    for (const e of sesiune.exercitii) {
      const def = dupaId(e.exercitiuId);
      if (def) for (const g of def.muschiPrimari) set.add(g);
    }
    return [...set];
  }, [sesiune]);

  if (!gata) return <Incarcare />;

  if (!sesiune) {
    return (
      <SafeAreaView style={st.ecran} edges={['top']}>
        <View style={st.centru}>
          <Text style={st.golText}>Antrenamentul nu a fost găsit.</Text>
          <Buton titlu="Înapoi" varianta="secundar" onPress={() => router.replace('/')} />
        </View>
      </SafeAreaView>
    );
  }

  async function salveazaEvaluarea() {
    await scrie((d) => ({
      ...d,
      sesiuni: d.sesiuni.map((s) =>
        s.id === id ? { ...s, dificultate, energie, notita } : s,
      ),
    }));
    setSalvat(true);
  }

  const nrExercitii = sesiune.exercitii.length;
  const nrSeturi = seturiFinalizate(sesiune);
  const nrRepetari = repetariTotale(sesiune);
  const cifre = [
    { v: formatMinute(sesiune.durataSec), e: 'durată' },
    { v: formatNumar(nrExercitii), e: nrExercitii === 1 ? 'exercițiu' : 'exerciții' },
    { v: formatNumar(nrSeturi), e: nrSeturi === 1 ? 'set' : 'seturi' },
    { v: formatNumar(nrRepetari), e: nrRepetari === 1 ? 'repetare' : 'repetări' },
  ];

  return (
    <SafeAreaView style={st.ecran} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={st.continut} showsVerticalScrollIndicator={false}>
        <View style={st.antet}>
          <Pressable
            onPress={() => (nou ? router.replace('/') : router.back())}
            hitSlop={10}
            style={st.antetButon}>
            <Ionicons name="close" size={22} color={culori.text} />
          </Pressable>
        </View>

        <View style={st.capac}>
          <View style={st.capacCerc}>
            <Ionicons name="checkmark" size={32} color={culori.peAccent} />
          </View>
          <Text style={st.capacTitlu}>
            {nou ? 'Antrenament finalizat' : sesiune.nume}
          </Text>
          <Text style={st.capacSub}>
            {nou ? sesiune.nume : ''}
            {nou ? ' · ' : ''}
            {dataLizibila(sesiune.data)}
          </Text>
        </View>

        <Card style={st.volumCard}>
          <Text style={st.volumEticheta}>Volum total ridicat</Text>
          <Text style={st.volumValoare}>{formatVolum(volumSesiune(sesiune), unitati)}</Text>
          {comparatie ? (
            <View style={st.comparatie}>
              <Ionicons
                name={comparatie.diferentaProcent >= 0 ? 'trending-up' : 'trending-down'}
                size={15}
                color={comparatie.diferentaProcent >= 0 ? culori.accent : culori.avertisment}
              />
              <Text style={st.comparatieText}>
                {comparatie.diferentaProcent >= 0 ? '+' : ''}
                {comparatie.diferentaProcent}%{' '}
                {comparatie.cateAnterioare === 1
                  ? `față de antrenamentul „${sesiune.nume}” anterior`
                  : `față de media celor ${plural(comparatie.cateAnterioare, 'antrenament', 'antrenamente')} „${sesiune.nume}” anterioare`}
              </Text>
            </View>
          ) : null}
        </Card>

        <View style={st.grilaCifre}>
          {cifre.map((c) => (
            <Card key={c.e} style={st.cifraCard}>
              <Text style={st.cifraValoare}>{c.v}</Text>
              <Text style={st.cifraEticheta}>{c.e}</Text>
            </Card>
          ))}
        </View>

        {recorduri.length > 0 ? (
          <Card style={st.prCard}>
            <View style={st.prCap}>
              <Ionicons name="trophy" size={19} color={culori.accent} />
              <Text style={st.sectiuneTitlu}>
                {recorduri.length} {recorduri.length === 1 ? 'record nou' : 'recorduri noi'}
              </Text>
            </View>
            {recorduri.map((r) => (
              <View key={r.exercitiuId} style={st.prRand}>
                <Text style={st.prNume} numberOfLines={1}>
                  {r.nume}
                </Text>
                <Text style={st.prValoare}>
                  {greutateScurta(r.greutate, unitati)} {numeUnitate(unitati)} × {r.repetari}
                </Text>
              </View>
            ))}
          </Card>
        ) : null}

        {grupe.length > 0 ? (
          <Card style={st.sectiune}>
            <Text style={st.sectiuneTitlu}>Grupe musculare lucrate</Text>
            <View style={st.etichete}>
              {grupe.map((g) => (
                <Eticheta key={g} titlu={NUME_GRUPA[g]} ton="accent" />
              ))}
            </View>
          </Card>
        ) : null}

        <Card style={st.sectiune}>
          <Text style={st.sectiuneTitlu}>Exerciții</Text>
          {sesiune.exercitii.map((e) => {
            const finalizate = e.seturi.filter((s) => s.finalizat);
            const cel = finalizate.reduce(
              (m, s) => (unuRM(s.greutate, s.repetari) > unuRM(m.greutate, m.repetari) ? s : m),
              finalizate[0],
            );
            return (
              <Pressable
                key={e.id}
                onPress={() => router.push(`/exercitiu/${e.exercitiuId}`)}
                style={st.exRand}>
                <View style={st.flex}>
                  <Text style={st.exNume} numberOfLines={1}>
                    {e.nume}
                  </Text>
                  <Text style={st.exSub}>
                    {finalizate.length} {finalizate.length === 1 ? 'set' : 'seturi'} ·{' '}
                    {finalizate
                      .map((s) => `${greutateScurta(s.greutate, unitati)}×${s.repetari}`)
                      .join(', ')}
                  </Text>
                  {e.notita ? <Text style={st.exNotita}>„{e.notita}”</Text> : null}
                </View>
                {cel ? (
                  <Text style={st.exCel}>{formatGreutate(cel.greutate, unitati)}</Text>
                ) : null}
              </Pressable>
            );
          })}
        </Card>

        <Card style={st.sectiune}>
          <Text style={st.sectiuneTitlu}>Cum a fost?</Text>
          <Text style={st.sectiuneSub}>Dificultate percepută (1 ușor – 5 foarte greu)</Text>
          <View style={st.scara}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Pressable
                key={n}
                onPress={() => setDificultate(n)}
                style={[st.scaraButon, dificultate === n && st.scaraButonActiv]}>
                <Text style={[st.scaraText, dificultate === n && st.scaraTextActiv]}>{n}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={st.sectiuneSub}>Nivel de energie (1 epuizat – 5 plin de energie)</Text>
          <View style={st.scara}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Pressable
                key={n}
                onPress={() => setEnergie(n)}
                style={[st.scaraButon, energie === n && st.scaraButonActiv]}>
                <Text style={[st.scaraText, energie === n && st.scaraTextActiv]}>{n}</Text>
              </Pressable>
            ))}
          </View>
          <TextInput
            value={notita}
            onChangeText={setNotita}
            placeholder="Notiță despre antrenament (opțional)"
            placeholderTextColor={culori.textTertiar}
            multiline
            style={st.notita}
          />
          <Buton
            titlu={salvat ? 'Salvat' : 'Salvează evaluarea'}
            icona={salvat ? 'checkmark' : 'save-outline'}
            varianta="secundar"
            onPress={salveazaEvaluarea}
          />
        </Card>

        {dificultate === 5 ? (
          <Card style={st.avertisment}>
            <Ionicons name="information-circle-outline" size={18} color={culori.avertisment} />
            <Text style={st.avertismentText}>
              Ai marcat antrenamentul ca foarte greu. Lasă cel puțin 48 de ore grupelor
              lucrate înainte să le reiei și dormi suficient — recuperarea e partea în
              care apare progresul.
            </Text>
          </Card>
        ) : null}

        <Buton
          titlu="Înapoi acasă"
          icona="home"
          onPress={() => router.replace('/')}
          style={st.jos}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  ecran: { backgroundColor: culori.fundal, flex: 1 },
  continut: { gap: spatii.m, padding: spatii.l, paddingBottom: spatii.xxl },
  flex: { flex: 1 },
  centru: { alignItems: 'center', flex: 1, gap: spatii.l, justifyContent: 'center' },
  golText: { color: culori.textSecundar, fontSize: 14 },

  antet: { alignItems: 'flex-start', flexDirection: 'row' },
  antetButon: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.pastila,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },

  capac: { alignItems: 'center', gap: spatii.s, paddingVertical: spatii.m },
  capacCerc: {
    alignItems: 'center',
    backgroundColor: culori.accent,
    borderRadius: raze.pastila,
    height: 64,
    justifyContent: 'center',
    width: 64,
  },
  capacTitlu: { ...T.titluMare, textAlign: 'center' },
  capacSub: { color: culori.textSecundar, fontSize: 13, textAlign: 'center' },

  volumCard: { alignItems: 'center', gap: 4 },
  volumEticheta: { color: culori.textSecundar, fontSize: 12.5, fontWeight: '600' },
  volumValoare: { color: culori.accent, fontSize: 34, fontWeight: '900' },
  comparatie: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
    marginTop: spatii.s,
    paddingHorizontal: spatii.s,
  },
  comparatieText: {
    color: culori.textSecundar,
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
  },

  grilaCifre: { flexDirection: 'row', flexWrap: 'wrap', gap: spatii.s },
  cifraCard: { alignItems: 'center', gap: 3, padding: spatii.m, width: '48%' },
  cifraValoare: { color: culori.text, fontSize: 18, fontWeight: '800' },
  cifraEticheta: { color: culori.textTertiar, fontSize: 11.5, fontWeight: '600' },

  prCard: { backgroundColor: culori.accentStins, gap: spatii.s },
  prCap: { alignItems: 'center', flexDirection: 'row', gap: spatii.s },
  prRand: { flexDirection: 'row', gap: spatii.m, justifyContent: 'space-between' },
  prNume: { color: culori.text, flex: 1, fontSize: 13.5, fontWeight: '700' },
  prValoare: { color: culori.accent, fontSize: 13.5, fontWeight: '800' },

  sectiune: { gap: spatii.s },
  sectiuneTitlu: { ...T.sectiune },
  sectiuneSub: { color: culori.textSecundar, fontSize: 12.5, marginTop: spatii.xs },
  etichete: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },

  exRand: {
    alignItems: 'center',
    borderTopColor: culori.margine,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: spatii.m,
    paddingVertical: spatii.m,
  },
  exNume: { color: culori.text, fontSize: 14, fontWeight: '700' },
  exSub: { color: culori.textSecundar, fontSize: 12, marginTop: 3 },
  exNotita: { color: culori.textTertiar, fontSize: 11.5, fontStyle: 'italic', marginTop: 3 },
  exCel: { color: culori.accent, fontSize: 13.5, fontWeight: '800' },

  scara: { flexDirection: 'row', gap: spatii.s },
  scaraButon: {
    alignItems: 'center',
    backgroundColor: culori.camp,
    borderRadius: raze.mic,
    flex: 1,
    paddingVertical: 13,
  },
  scaraButonActiv: { backgroundColor: culori.accent },
  scaraText: { color: culori.textSecundar, fontSize: 15, fontWeight: '800' },
  scaraTextActiv: { color: culori.peAccent },
  notita: {
    backgroundColor: culori.camp,
    borderRadius: raze.mic,
    color: culori.text,
    fontSize: 14,
    marginTop: spatii.s,
    minHeight: 70,
    padding: spatii.m,
    textAlignVertical: 'top',
  },

  avertisment: {
    backgroundColor: culori.cardRidicat,
    flexDirection: 'row',
    gap: spatii.s,
  },
  avertismentText: {
    color: culori.textSecundar,
    flex: 1,
    fontSize: 12.5,
    lineHeight: 18,
  },
  jos: { marginTop: spatii.s },
});
