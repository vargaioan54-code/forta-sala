import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { scrie, useDepozit } from '@/date/depozit';
import { NUME_GRUPA, ZILE_LUNG, ziISO } from '@/date/taxonomie';
import { Plan } from '@/date/tipuri';
import { notificaActualizarePlan, programeazaReamintiri } from '@/logica/notificari';
import { duplicaPlan, durataEstimataMin, genereazaPlan, grupeDinZi, planGol } from '@/logica/plan';
import { culori, raze, spatii, text as T } from '@/tema';
import { Buton, Card, Eticheta, Gol, Incarcare } from '@/ui';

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

export default function PlanTab() {
  const router = useRouter();
  const { date, gata, reincarca } = useDepozit((d) => ({
    planuri: d.planuri,
    profil: d.profil,
  }));
  useFocusEffect(useCallback(() => reincarca(), [reincarca]));
  const [lucrez, setLucrez] = useState(false);

  if (!gata || !date) return <Incarcare />;

  const planuri = date.planuri;
  const activ = planuri.find((p) => p.activ) ?? null;
  const ziAzi = ziISO(new Date());

  async function regenereaza() {
    if (!date?.profil) return;
    setLucrez(true);
    const nou = genereazaPlan(date.profil);
    await scrie((d) => ({
      ...d,
      planuri: [...d.planuri.map((p) => ({ ...p, activ: false })), nou],
    }));
    await programeazaReamintiri(nou);
    void notificaActualizarePlan(nou.nume);
    reincarca();
    setLucrez(false);
  }

  async function creeazaGol() {
    const p = planGol(`Plan ${planuri.length + 1}`);
    await scrie((d) => ({ ...d, planuri: [...d.planuri, p] }));
    reincarca();
    router.push({ pathname: '/plan/[id]', params: { id: p.id } });
  }

  async function activeaza(id: string) {
    const dupa = await scrie((d) => ({
      ...d,
      planuri: d.planuri.map((p) => ({ ...p, activ: p.id === id })),
    }));
    const nou = dupa.planuri.find((p) => p.id === id) ?? null;
    await programeazaReamintiri(nou);
    if (nou) void notificaActualizarePlan(nou.nume);
    reincarca();
  }

  async function dupaIdDuplica(p: Plan) {
    await scrie((d) => ({ ...d, planuri: [...d.planuri, duplicaPlan(p)] }));
    reincarca();
  }

  function sterge(p: Plan) {
    confirma('Ștergi planul?', `„${p.nume}" va fi eliminat definitiv.`, async () => {
      await scrie((d) => {
        const ramase = d.planuri.filter((x) => x.id !== p.id);
        if (p.activ && ramase.length) ramase[0] = { ...ramase[0], activ: true };
        return { ...d, planuri: ramase };
      });
      reincarca();
    });
  }

  return (
    <SafeAreaView style={st.ecran} edges={['top']}>
      <ScrollView contentContainerStyle={st.continut} showsVerticalScrollIndicator={false}>
        <View style={st.antet}>
          <Text style={st.titlu}>Plan</Text>
          <Pressable onPress={creeazaGol} hitSlop={8} style={st.iconaButon}>
            <Ionicons name="add" size={22} color={culori.text} />
          </Pressable>
        </View>

        {!activ ? (
          <Gol
            icona="sparkles-outline"
            titlu="Niciun plan"
            mesaj="Generăm unul pornind de la profilul tău sau creezi manual unul gol."
            actiune={{ titlu: 'Generează plan', onPress: regenereaza }}
          />
        ) : (
          <>
            <Card>
              <View style={st.capRand}>
                <View style={st.flex}>
                  <Text style={st.planNume}>{activ.nume}</Text>
                  <Text style={st.planDesc}>{activ.descriere || 'Plan personalizat'}</Text>
                </View>
                <Eticheta titlu="Activ" ton="accent" />
              </View>
              <View style={st.actiuni}>
                <Buton
                  titlu="Editează"
                  icona="create-outline"
                  varianta="secundar"
                  onPress={() => router.push({ pathname: '/plan/[id]', params: { id: activ.id } })}
                  style={st.flex}
                />
                <Buton
                  titlu="Regenerează"
                  icona="refresh"
                  varianta="fantoma"
                  dezactivat={lucrez}
                  onPress={regenereaza}
                  style={st.flex}
                />
              </View>
            </Card>

            <Text style={st.sectiune}>Săptămâna ta</Text>
            {activ.zile.map((z) => {
              const esteAzi = z.ziSaptamanii === ziAzi;
              return (
                <Card
                  key={z.id}
                  onPress={() => router.push({ pathname: '/plan/[id]', params: { id: activ.id, zi: z.id } })}
                  style={[st.zi, esteAzi && st.ziAzi]}>
                  <View style={st.ziRand}>
                    <View style={[st.ziBadge, z.odihna && st.ziBadgeOdihna]}>
                      <Text style={[st.ziBadgeText, z.odihna && st.ziBadgeTextOdihna]}>
                        {ZILE_LUNG[z.ziSaptamanii - 1].slice(0, 3).toUpperCase()}
                      </Text>
                    </View>
                    <View style={st.flex}>
                      <Text style={st.ziNume}>{z.odihna ? 'Odihnă' : z.nume}</Text>
                      {z.odihna ? (
                        <Text style={st.ziSub}>Recuperare</Text>
                      ) : (
                        <Text style={st.ziSub}>
                          {z.exercitii.length} exerciții · ~{durataEstimataMin(z)} min
                        </Text>
                      )}
                    </View>
                    {esteAzi && !z.odihna ? (
                      <Pressable
                        onPress={() =>
                          router.push({
                            pathname: '/antrenament',
                            params: { planId: activ.id, ziId: z.id },
                          })
                        }
                        hitSlop={8}
                        style={st.play}>
                        <Ionicons name="play" size={16} color={culori.peAccent} />
                      </Pressable>
                    ) : (
                      <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={culori.textTertiar}
                      />
                    )}
                  </View>
                  {!z.odihna && z.exercitii.length > 0 ? (
                    <View style={st.etichete}>
                      {grupeDinZi(z)
                        .slice(0, 4)
                        .map((g) => (
                          <Eticheta key={g} titlu={NUME_GRUPA[g]} />
                        ))}
                    </View>
                  ) : null}
                </Card>
              );
            })}
          </>
        )}

        {planuri.length > 0 ? (
          <>
            <Text style={st.sectiune}>Toate planurile</Text>
            {planuri.map((p) => (
              <Card key={p.id} style={st.planRand}>
                <Pressable style={st.flex} onPress={() => router.push({ pathname: '/plan/[id]', params: { id: p.id } })}>
                  <Text style={st.planNumeMic} numberOfLines={1}>
                    {p.nume}
                  </Text>
                  <Text style={st.ziSub}>
                    {p.zile.filter((z) => !z.odihna).length} zile de antrenament
                    {p.generat ? ' · generat' : ''}
                  </Text>
                </Pressable>
                <View style={st.planActiuni}>
                  {!p.activ ? (
                    <Pressable onPress={() => activeaza(p.id)} hitSlop={8} style={st.mic}>
                      <Ionicons name="checkmark-circle-outline" size={20} color={culori.accent} />
                    </Pressable>
                  ) : (
                    <Ionicons name="checkmark-circle" size={20} color={culori.accent} />
                  )}
                  <Pressable onPress={() => dupaIdDuplica(p)} hitSlop={8} style={st.mic}>
                    <Ionicons name="copy-outline" size={18} color={culori.textSecundar} />
                  </Pressable>
                  <Pressable onPress={() => sterge(p)} hitSlop={8} style={st.mic}>
                    <Ionicons name="trash-outline" size={18} color={culori.eroare} />
                  </Pressable>
                </View>
              </Card>
            ))}
          </>
        ) : null}

        <Buton
          titlu="Plan nou gol"
          icona="add"
          varianta="fantoma"
          onPress={creeazaGol}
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

  antet: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  titlu: { ...T.titluMare },
  iconaButon: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.pastila,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },

  capRand: { alignItems: 'flex-start', flexDirection: 'row', gap: spatii.m },
  planNume: { ...T.titlu },
  planDesc: { color: culori.textSecundar, fontSize: 13, marginTop: 3 },
  actiuni: { flexDirection: 'row', gap: spatii.s, marginTop: spatii.l },

  sectiune: { ...T.sectiune, marginTop: spatii.s },

  zi: { borderColor: 'transparent', borderWidth: 1.5, gap: spatii.m },
  ziAzi: { borderColor: culori.accent },
  ziRand: { alignItems: 'center', flexDirection: 'row', gap: spatii.m },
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
  play: {
    alignItems: 'center',
    backgroundColor: culori.accent,
    borderRadius: raze.pastila,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  etichete: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },

  planRand: { alignItems: 'center', flexDirection: 'row', gap: spatii.m },
  planNumeMic: { color: culori.text, fontSize: 14.5, fontWeight: '700' },
  planActiuni: { alignItems: 'center', flexDirection: 'row', gap: spatii.s },
  mic: { padding: 3 },
  jos: { marginTop: spatii.s },
});
