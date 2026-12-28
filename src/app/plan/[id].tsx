import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { citeste, idNou, scrie } from '@/date/depozit';
import { dupaId } from '@/date/exercitii';
import { NUME_GRUPA, ZILE_LUNG } from '@/date/taxonomie';
import { ExercitiuPlan, Plan, ZiPlan } from '@/date/tipuri';
import { notificaActualizarePlan, programeazaReamintiri } from '@/logica/notificari';
import { durataEstimataMin, grupeDinZi } from '@/logica/plan';
import { culori, raze, spatii, text as T } from '@/tema';
import { Buton, Card, Eticheta, Incarcare } from '@/ui';
import AlegeExercitiu from '@/ui/alege-exercitiu';

const confirma = (titlu: string, mesaj: string, laDa: () => void) => {
  if (Platform.OS === 'web') {
    // eslint-disable-next-line no-alert
    if (window.confirm(`${titlu}\n\n${mesaj}`)) laDa();
    return;
  }
  Alert.alert(titlu, mesaj, [
    { text: 'Renunță', style: 'cancel' },
    { text: 'Da', style: 'destructive', onPress: laDa },
  ]);
};

export default function EditorPlan() {
  const { id, zi: ziInitiala } = useLocalSearchParams<{ id: string; zi?: string }>();
  const router = useRouter();
  const navigatie = useNavigation();

  const [plan, setPlan] = useState<Plan | null>(null);
  const [gata, setGata] = useState(false);
  const [ziDeschisa, setZiDeschisa] = useState<string | null>(ziInitiala ?? null);
  const [alegePentru, setAlegePentru] = useState<string | null>(null);
  const [editezNume, setEditezNume] = useState(false);

  useEffect(() => {
    (async () => {
      const d = await citeste();
      setPlan(d.planuri.find((p) => p.id === id) ?? null);
      setGata(true);
    })();
  }, [id]);

  useEffect(() => {
    if (plan) navigatie.setOptions({ title: plan.nume });
  }, [plan, navigatie]);

  const salveaza = useCallback(async (p: Plan) => {
    const actualizat = { ...p, modificatLa: new Date().toISOString() };
    setPlan(actualizat);
    await scrie((d) => ({
      ...d,
      planuri: d.planuri.map((x) => (x.id === actualizat.id ? actualizat : x)),
    }));
  }, []);

  if (!gata) return <Incarcare />;
  if (!plan) {
    return (
      <View style={st.centru}>
        <Text style={st.golText}>Planul nu a fost găsit.</Text>
        <Buton titlu="Înapoi" varianta="secundar" onPress={() => router.back()} />
      </View>
    );
  }

  const modificaZi = (ziId: string, schimbare: Partial<ZiPlan>) =>
    salveaza({
      ...plan,
      zile: plan.zile.map((z) => (z.id === ziId ? { ...z, ...schimbare } : z)),
    });

  const modificaExercitiu = (
    ziId: string,
    exId: string,
    schimbare: Partial<ExercitiuPlan>,
  ) =>
    salveaza({
      ...plan,
      zile: plan.zile.map((z) =>
        z.id !== ziId
          ? z
          : {
              ...z,
              exercitii: z.exercitii.map((e) => (e.id === exId ? { ...e, ...schimbare } : e)),
            },
      ),
    });

  const mutaExercitiu = (ziId: string, index: number, directie: -1 | 1) => {
    const zi = plan.zile.find((z) => z.id === ziId);
    if (!zi) return;
    const tinta = index + directie;
    if (tinta < 0 || tinta >= zi.exercitii.length) return;
    const lista = [...zi.exercitii];
    [lista[index], lista[tinta]] = [lista[tinta], lista[index]];
    modificaZi(ziId, { exercitii: lista });
  };

  const stergeExercitiu = (ziId: string, exId: string) => {
    const zi = plan.zile.find((z) => z.id === ziId);
    if (!zi) return;
    modificaZi(ziId, { exercitii: zi.exercitii.filter((e) => e.id !== exId) });
  };

  const adauga = (exercitiuId: string) => {
    const ziId = alegePentru;
    if (!ziId) return;
    const zi = plan.zile.find((z) => z.id === ziId);
    if (!zi) return;
    const def = dupaId(exercitiuId);
    const nou: ExercitiuPlan = {
      id: idNou(),
      exercitiuId,
      serii: def?.mecanica === 'compus' ? 4 : 3,
      repetari: def?.mecanica === 'compus' ? 8 : 12,
      pauzaSec: def?.mecanica === 'compus' ? 120 : 60,
      greutateSugerata: null,
      notita: '',
    };
    modificaZi(ziId, {
      exercitii: [...zi.exercitii, nou],
      odihna: false,
      nume: zi.odihna ? `Antrenament ${ZILE_LUNG[zi.ziSaptamanii - 1]}` : zi.nume,
    });
    setAlegePentru(null);
  };

  return (
    <ScrollView style={st.ecran} contentContainerStyle={st.continut}>
      <Card style={st.sectiune}>
        {editezNume ? (
          <TextInput
            value={plan.nume}
            onChangeText={(t) => setPlan({ ...plan, nume: t })}
            onBlur={() => {
              setEditezNume(false);
              salveaza(plan);
            }}
            autoFocus
            style={st.numeInput}
          />
        ) : (
          <Pressable onPress={() => setEditezNume(true)} style={st.numeRand}>
            <Text style={st.numePlan}>{plan.nume}</Text>
            <Ionicons name="create-outline" size={17} color={culori.textSecundar} />
          </Pressable>
        )}
        <Text style={st.desc}>{plan.descriere || 'Apasă pe nume ca să îl schimbi'}</Text>
        {!plan.activ ? (
          <Buton
            titlu="Fă-l plan activ"
            icona="checkmark-circle-outline"
            varianta="secundar"
            onPress={async () => {
              await scrie((d) => ({
                ...d,
                planuri: d.planuri.map((p) => ({ ...p, activ: p.id === plan.id })),
              }));
              const activat = { ...plan, activ: true };
              setPlan(activat);
              await programeazaReamintiri(activat);
              void notificaActualizarePlan(activat.nume);
            }}
          />
        ) : (
          <Eticheta titlu="Plan activ" ton="accent" />
        )}
      </Card>

      {plan.zile.map((zi) => {
        const deschisa = ziDeschisa === zi.id;
        return (
          <Card key={zi.id} style={st.ziCard}>
            <Pressable
              onPress={() => setZiDeschisa(deschisa ? null : zi.id)}
              style={st.ziCap}>
              <View style={[st.ziBadge, zi.odihna && st.ziBadgeOdihna]}>
                <Text style={[st.ziBadgeText, zi.odihna && st.ziBadgeTextOdihna]}>
                  {ZILE_LUNG[zi.ziSaptamanii - 1].slice(0, 3).toUpperCase()}
                </Text>
              </View>
              <View style={st.flex}>
                <Text style={st.ziNume}>{zi.odihna ? 'Odihnă' : zi.nume}</Text>
                <Text style={st.ziSub}>
                  {zi.odihna
                    ? 'Zi de recuperare'
                    : `${zi.exercitii.length} exerciții · ~${durataEstimataMin(zi)} min`}
                </Text>
              </View>
              <Ionicons
                name={deschisa ? 'chevron-up' : 'chevron-down'}
                size={18}
                color={culori.textTertiar}
              />
            </Pressable>

            {!zi.odihna && zi.exercitii.length > 0 && !deschisa ? (
              <View style={st.etichete}>
                {grupeDinZi(zi).map((g) => (
                  <Eticheta key={g} titlu={NUME_GRUPA[g]} />
                ))}
              </View>
            ) : null}

            {deschisa ? (
              <View style={st.ziCorp}>
                <View style={st.randComutator}>
                  <Text style={st.comutatorEticheta}>Zi de odihnă</Text>
                  <Pressable
                    onPress={() => modificaZi(zi.id, { odihna: !zi.odihna })}
                    style={[st.comutator, zi.odihna && st.comutatorPornit]}>
                    <View style={[st.bila, zi.odihna && st.bilaPornit]} />
                  </Pressable>
                </View>

                {!zi.odihna ? (
                  <>
                    <TextInput
                      value={zi.nume === 'Odihnă' ? '' : zi.nume}
                      onChangeText={(t) => modificaZi(zi.id, { nume: t })}
                      placeholder="Nume antrenament (ex. Împins)"
                      placeholderTextColor={culori.textTertiar}
                      style={st.camp}
                    />

                    {zi.exercitii.map((ep, i) => {
                      const def = dupaId(ep.exercitiuId);
                      return (
                        <View key={ep.id} style={st.exCard}>
                          <View style={st.exCap}>
                            <Pressable
                              onPress={() => router.push(`/exercitiu/${ep.exercitiuId}`)}
                              style={st.flex}>
                              <Text style={st.exNume} numberOfLines={2}>
                                {def?.nume ?? ep.exercitiuId}
                              </Text>
                              <Text style={st.exSub}>
                                {def ? NUME_GRUPA[def.grupa] : ''}
                              </Text>
                            </Pressable>
                            <Pressable
                              onPress={() => mutaExercitiu(zi.id, i, -1)}
                              hitSlop={6}
                              style={st.mic}>
                              <Ionicons
                                name="arrow-up"
                                size={16}
                                color={i === 0 ? culori.textTertiar : culori.textSecundar}
                              />
                            </Pressable>
                            <Pressable
                              onPress={() => mutaExercitiu(zi.id, i, 1)}
                              hitSlop={6}
                              style={st.mic}>
                              <Ionicons
                                name="arrow-down"
                                size={16}
                                color={
                                  i === zi.exercitii.length - 1
                                    ? culori.textTertiar
                                    : culori.textSecundar
                                }
                              />
                            </Pressable>
                            <Pressable
                              onPress={() =>
                                confirma('Scoți exercițiul?', def?.nume ?? '', () =>
                                  stergeExercitiu(zi.id, ep.id),
                                )
                              }
                              hitSlop={6}
                              style={st.mic}>
                              <Ionicons name="trash-outline" size={16} color={culori.eroare} />
                            </Pressable>
                          </View>
                          <View style={st.exCampuri}>
                            {(
                              [
                                { k: 'serii' as const, e: 'serii' },
                                { k: 'repetari' as const, e: 'repetări' },
                                { k: 'pauzaSec' as const, e: 'pauză (s)' },
                              ] as const
                            ).map((c) => (
                              <View key={c.k} style={st.exCampCutie}>
                                <Text style={st.exCampEticheta}>{c.e}</Text>
                                <TextInput
                                  value={String(ep[c.k])}
                                  onChangeText={(t) =>
                                    modificaExercitiu(zi.id, ep.id, {
                                      [c.k]: Math.max(0, Number(t) || 0),
                                    })
                                  }
                                  keyboardType="number-pad"
                                  style={st.exCamp}
                                />
                              </View>
                            ))}
                          </View>
                        </View>
                      );
                    })}

                    <Pressable onPress={() => setAlegePentru(zi.id)} style={st.adauga}>
                      <Ionicons name="add" size={17} color={culori.accent} />
                      <Text style={st.adaugaText}>Adaugă exercițiu</Text>
                    </Pressable>
                  </>
                ) : null}
              </View>
            ) : null}
          </Card>
        );
      })}

      <Modal
        visible={alegePentru !== null}
        animationType="slide"
        onRequestClose={() => setAlegePentru(null)}>
        <AlegeExercitiu
          titlu="Adaugă în plan"
          onAlege={adauga}
          onInchide={() => setAlegePentru(null)}
        />
      </Modal>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  ecran: { backgroundColor: culori.fundal, flex: 1 },
  continut: { gap: spatii.m, padding: spatii.l, paddingBottom: spatii.xxl },
  flex: { flex: 1 },
  centru: {
    alignItems: 'center',
    backgroundColor: culori.fundal,
    flex: 1,
    gap: spatii.l,
    justifyContent: 'center',
  },
  golText: { color: culori.textSecundar, fontSize: 14 },

  sectiune: { gap: spatii.s },
  numeRand: { alignItems: 'center', flexDirection: 'row', gap: spatii.s },
  numePlan: { ...T.titlu },
  numeInput: {
    backgroundColor: culori.camp,
    borderRadius: raze.mic,
    color: culori.text,
    fontSize: 18,
    fontWeight: '800',
    padding: spatii.m,
  },
  desc: { color: culori.textSecundar, fontSize: 12.5 },

  ziCard: { gap: spatii.m },
  ziCap: { alignItems: 'center', flexDirection: 'row', gap: spatii.m },
  ziBadge: {
    alignItems: 'center',
    backgroundColor: culori.accentStins,
    borderRadius: raze.mic,
    height: 40,
    justifyContent: 'center',
    width: 46,
  },
  ziBadgeOdihna: { backgroundColor: culori.camp },
  ziBadgeText: { color: culori.accent, fontSize: 11.5, fontWeight: '800' },
  ziBadgeTextOdihna: { color: culori.textTertiar },
  ziNume: { color: culori.text, fontSize: 14.5, fontWeight: '700' },
  ziSub: { color: culori.textSecundar, fontSize: 12.5, marginTop: 2 },
  etichete: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  ziCorp: { gap: spatii.s },

  randComutator: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  comutatorEticheta: { color: culori.textSecundar, fontSize: 13, fontWeight: '600' },
  comutator: {
    backgroundColor: culori.camp,
    borderRadius: raze.pastila,
    height: 28,
    justifyContent: 'center',
    padding: 3,
    width: 48,
  },
  comutatorPornit: { backgroundColor: culori.accent },
  bila: {
    backgroundColor: culori.textTertiar,
    borderRadius: raze.pastila,
    height: 22,
    width: 22,
  },
  bilaPornit: { backgroundColor: culori.peAccent, marginLeft: 20 },

  camp: {
    backgroundColor: culori.camp,
    borderRadius: raze.mic,
    color: culori.text,
    fontSize: 14,
    fontWeight: '600',
    padding: spatii.m,
  },

  exCard: {
    backgroundColor: culori.cardRidicat,
    borderRadius: raze.mediu,
    gap: spatii.s,
    padding: spatii.m,
  },
  exCap: { alignItems: 'center', flexDirection: 'row', gap: 4 },
  exNume: { color: culori.text, fontSize: 13.5, fontWeight: '700', lineHeight: 18 },
  exSub: { color: culori.textTertiar, fontSize: 11, marginTop: 2 },
  mic: { padding: 4 },
  exCampuri: { flexDirection: 'row', gap: spatii.s },
  exCampCutie: { flex: 1, gap: 3 },
  exCampEticheta: { color: culori.textTertiar, fontSize: 10, fontWeight: '700' },
  exCamp: {
    backgroundColor: culori.camp,
    borderRadius: 8,
    color: culori.text,
    fontSize: 14,
    fontWeight: '700',
    paddingVertical: 8,
    textAlign: 'center',
  },

  adauga: {
    alignItems: 'center',
    borderColor: culori.margine,
    borderRadius: raze.mediu,
    borderStyle: 'dashed',
    borderWidth: 1,
    flexDirection: 'row',
    gap: 5,
    justifyContent: 'center',
    paddingVertical: spatii.m,
  },
  adaugaText: { color: culori.accent, fontSize: 13, fontWeight: '700' },
});
