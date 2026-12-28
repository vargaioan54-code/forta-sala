import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { citeste, idNou, scrie } from '@/date/depozit';
import { dupaId, urlPoza } from '@/date/exercitii';
import { NUME_GRUPA } from '@/date/taxonomie';
import { Sesiune, SetEfectuat } from '@/date/tipuri';
import { anuleaza, programeazaFinalPauza } from '@/logica/notificari';
import {
  comutaPauza,
  durataActiva,
  exercitiuSesiuneNou,
  finalizeazaSesiune,
  formatDurata,
  salveazaSesiuneActiva,
  seturiFinalizate,
  sesiuneDinZi,
  sesiuneLibera,
  ultimaGreutate,
  volumSesiune,
} from '@/logica/sesiune';
import {
  campGreutate,
  citesteGreutate,
  formatVolum,
  greutateScurta,
  numeUnitate,
  useUnitati,
} from '@/logica/unitati';
import { culori, raze, spatii, text as T } from '@/tema';
import { BaraProgres, Buton, Card, Eticheta, Incarcare, Segmente } from '@/ui';
import AlegeExercitiu from '@/ui/alege-exercitiu';
import { confirma } from '@/ui/confirma';

const vibreaza = (tip: 'usor' | 'succes' | 'alerta') => {
  if (Platform.OS === 'web') return;
  if (tip === 'usor') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  else if (tip === 'succes')
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  else Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
};

export default function Antrenament() {
  const router = useRouter();
  const { planId, ziId, liber } = useLocalSearchParams<{
    planId?: string;
    ziId?: string;
    liber?: string;
  }>();

  const [sesiune, setSesiune] = useState<Sesiune | null>(null);
  const [gata, setGata] = useState(false);
  const [index, setIndex] = useState(0);
  // Momentul (epoch ms) la care se termină pauza dintre seturi. Ținem capătul,
  // nu secundele rămase, ca numărătoarea să nu derapeze dacă ecranul e înghețat.
  const [pauzaExpira, setPauzaExpira] = useState<number | null>(null);
  const [acum, setAcum] = useState(() => Date.now());
  const [alegeDeschis, setAlegeDeschis] = useState(false);
  const [inlocuieste, setInlocuieste] = useState(false);
  const [notitaDeschisa, setNotitaDeschisa] = useState(false);
  const [vibratieActiva, setVibratieActiva] = useState(true);
  // Textul brut cât timp câmpul e în editare, ca „82,5" să nu fie rescris de
  // valoarea convertită la fiecare tastă.
  const [tastat, setTastat] = useState<Record<string, string>>({});
  const unitati = useUnitati();

  const [sesiuniAnterioare, setSesiuniAnterioare] = useState<Sesiune[]>([]);
  const notificarePauza = useRef<string | null>(null);

  // pornire sau reluare
  useEffect(() => {
    let anulat = false;
    (async () => {
      const d = await citeste();
      if (anulat) return;
      const finalizate = d.sesiuni.filter((s) => s.finalizata);
      setSesiuniAnterioare(finalizate);
      setVibratieActiva(d.preferinte.vibratieLaPauza);

      if (d.sesiuneActiva) {
        setSesiune(d.sesiuneActiva);
        setGata(true);
        return;
      }
      let noua: Sesiune;
      if (liber === '1' || !planId || !ziId) {
        noua = sesiuneLibera();
      } else {
        const plan = d.planuri.find((p) => p.id === planId);
        const zi = plan?.zile.find((z) => z.id === ziId);
        noua = plan && zi ? sesiuneDinZi(plan, zi, finalizate) : sesiuneLibera();
      }
      await salveazaSesiuneActiva(noua);
      setSesiune(noua);
      setGata(true);
    })();
    return () => {
      anulat = true;
    };
  }, [planId, ziId, liber]);

  // Un singur puls de o secundă; ambele cronometre se recalculează din el.
  useEffect(() => {
    const t = setInterval(() => setAcum(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // Sfârșitul pauzei dintre seturi: un singur temporizator pe capătul pauzei.
  useEffect(() => {
    if (pauzaExpira === null) return;
    const t = setTimeout(
      () => {
        if (vibratieActiva) vibreaza('alerta');
        notificarePauza.current = null;
        setPauzaExpira(null);
      },
      Math.max(0, pauzaExpira - Date.now()),
    );
    return () => clearTimeout(t);
  }, [pauzaExpira, vibratieActiva]);

  const salveaza = useCallback(async (s: Sesiune) => {
    setSesiune(s);
    await salveazaSesiuneActiva(s);
  }, []);

  const exercitiu = sesiune?.exercitii[index] ?? null;
  const def = exercitiu ? dupaId(exercitiu.exercitiuId) : null;
  const ultima = useMemo(
    () => (exercitiu ? ultimaGreutate(sesiuniAnterioare, exercitiu.exercitiuId) : null),
    [exercitiu, sesiuniAnterioare],
  );

  const inPauza = Boolean(sesiune?.pauzaDeLa);
  const cronometru = sesiune ? durataActiva(sesiune, acum) : 0;
  const pauzaRamasa =
    pauzaExpira === null ? null : Math.max(0, Math.round((pauzaExpira - acum) / 1000));

  if (!gata || !sesiune) return <Incarcare mesaj="Pregătim antrenamentul" />;

  const total = sesiune.exercitii.length;
  const facuteTotal = seturiFinalizate(sesiune);
  const seturiTotale = sesiune.exercitii.reduce((t, e) => t + e.seturi.length, 0);

  function modificaSet(setId: string, schimbare: Partial<SetEfectuat>) {
    if (!sesiune || !exercitiu) return;
    salveaza({
      ...sesiune,
      exercitii: sesiune.exercitii.map((e) =>
        e.id !== exercitiu.id
          ? e
          : {
              ...e,
              seturi: e.seturi.map((s) => (s.id === setId ? { ...s, ...schimbare } : s)),
            },
      ),
    });
  }

  function bifeaza(set: SetEfectuat) {
    if (!exercitiu) return;
    const nou = !set.finalizat;
    modificaSet(set.id, {
      finalizat: nou,
      laOra: nou ? new Date().toISOString() : null,
    });
    if (nou) {
      if (vibratieActiva) vibreaza('succes');
      setPauzaExpira(Date.now() + exercitiu.pauzaSec * 1000);
      void anuleaza(notificarePauza.current).then(async () => {
        notificarePauza.current = await programeazaFinalPauza(exercitiu.pauzaSec);
      });
    }
  }

  function adaugaSet() {
    if (!sesiune || !exercitiu) return;
    const ultim = exercitiu.seturi.at(-1);
    salveaza({
      ...sesiune,
      exercitii: sesiune.exercitii.map((e) =>
        e.id !== exercitiu.id
          ? e
          : {
              ...e,
              seturi: [
                ...e.seturi,
                {
                  id: idNou(),
                  index: e.seturi.length + 1,
                  greutate: ultim?.greutate ?? 0,
                  repetari: ultim?.repetari ?? 10,
                  finalizat: false,
                  laOra: null,
                },
              ],
            },
      ),
    });
  }

  function stergeSet(setId: string) {
    if (!sesiune || !exercitiu || exercitiu.seturi.length <= 1) return;
    salveaza({
      ...sesiune,
      exercitii: sesiune.exercitii.map((e) =>
        e.id !== exercitiu.id
          ? e
          : {
              ...e,
              seturi: e.seturi
                .filter((s) => s.id !== setId)
                .map((s, i) => ({ ...s, index: i + 1 })),
            },
      ),
    });
  }

  function adaugaExercitiu(exercitiuId: string) {
    if (!sesiune) return;
    const greutate = ultimaGreutate(sesiuniAnterioare, exercitiuId) ?? 0;
    const nou = exercitiuSesiuneNou(exercitiuId, 3, 10, 75, greutate);
    if (inlocuieste && exercitiu) {
      salveaza({
        ...sesiune,
        exercitii: sesiune.exercitii.map((e) => (e.id === exercitiu.id ? nou : e)),
      });
    } else {
      salveaza({ ...sesiune, exercitii: [...sesiune.exercitii, nou] });
      setIndex(sesiune.exercitii.length);
    }
    setAlegeDeschis(false);
    setInlocuieste(false);
  }

  function scoateExercitiu() {
    if (!sesiune || !exercitiu) return;
    confirma('Scoți exercițiul?', `„${exercitiu.nume}” iese din antrenamentul curent.`, () => {
      const ramase = sesiune.exercitii.filter((e) => e.id !== exercitiu.id);
      salveaza({ ...sesiune, exercitii: ramase });
      setIndex((i) => Math.max(0, Math.min(i, ramase.length - 1)));
    });
  }

  async function termina() {
    if (!sesiune) return;
    if (facuteTotal === 0) {
      confirma(
        'Niciun set bifat',
        'Antrenamentul va fi șters fără să fie salvat. Continui?',
        async () => {
          await salveazaSesiuneActiva(null);
          router.replace('/');
        },
      );
      return;
    }
    const { sesiune: finala } = await finalizeazaSesiune(sesiune, {
      dificultate: null,
      energie: null,
      notita: '',
    });
    router.replace({ pathname: '/rezumat/[id]', params: { id: finala.id, nou: '1' } });
  }

  function renunta() {
    confirma('Renunți la antrenament?', 'Progresul din această sesiune se pierde.', async () => {
      await scrie((d) => ({ ...d, sesiuneActiva: null }));
      router.replace('/');
    });
  }

  return (
    <SafeAreaView style={st.ecran} edges={['top', 'bottom']}>
      <View style={st.antet}>
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          hitSlop={10}
          style={st.antetButon}>
          <Ionicons name="chevron-down" size={22} color={culori.text} />
        </Pressable>
        <View style={st.antetMijloc}>
          <Text style={st.antetTitlu} numberOfLines={1}>
            {sesiune.nume}
          </Text>
          <Text style={st.antetSub}>
            {formatDurata(cronometru)} · {facuteTotal}/{seturiTotale} seturi ·{' '}
            {formatVolum(volumSesiune(sesiune), unitati)}
          </Text>
        </View>
        <Pressable
          onPress={() => salveaza(comutaPauza(sesiune))}
          hitSlop={10}
          style={[st.antetButon, inPauza && st.antetButonActiv]}>
          <Ionicons
            name={inPauza ? 'play' : 'pause'}
            size={18}
            color={inPauza ? culori.peAccent : culori.text}
          />
        </Pressable>
      </View>

      {inPauza ? (
        <View style={st.pauzaBanner}>
          <Ionicons name="pause-circle" size={16} color={culori.avertisment} />
          <Text style={st.pauzaBannerText}>Antrenament pus pe pauză</Text>
        </View>
      ) : null}

      {total === 0 ? (
        <View style={st.gol}>
          <Ionicons name="barbell-outline" size={44} color={culori.textTertiar} />
          <Text style={st.golTitlu}>Antrenament liber</Text>
          <Text style={st.golText}>Adaugă primul exercițiu ca să începi.</Text>
          <Buton
            titlu="Adaugă exercițiu"
            icona="add"
            onPress={() => {
              setInlocuieste(false);
              setAlegeDeschis(true);
            }}
            style={st.golButon}
          />
          <Buton titlu="Renunță" varianta="pericol" onPress={renunta} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={st.continut} showsVerticalScrollIndicator={false}>
          <View style={st.progresBloc}>
            <View style={st.progresRand}>
              <Text style={st.progresText}>
                Exercițiul {index + 1} din {total}
              </Text>
              <Text style={st.progresProcent}>
                {Math.round((facuteTotal / Math.max(1, seturiTotale)) * 100)}%
              </Text>
            </View>
            <BaraProgres valoare={facuteTotal / Math.max(1, seturiTotale)} inaltime={6} />
          </View>

          {exercitiu && def ? (
            <>
              <View style={st.numeBloc}>
                <Text style={st.numeExercitiu}>{exercitiu.nume}</Text>
                <View style={st.etichete}>
                  {def.muschiPrimari.map((g) => (
                    <Eticheta key={g} titlu={NUME_GRUPA[g]} ton="accent" />
                  ))}
                  {def.muschiSecundari.slice(0, 2).map((g) => (
                    <Eticheta key={g} titlu={NUME_GRUPA[g]} />
                  ))}
                </View>
              </View>

              <View style={st.poze}>
                {def.poze.slice(0, 2).map((p, i) => (
                  <View key={p} style={st.pozaCutie}>
                    <Image
                      source={{ uri: urlPoza(p) }}
                      style={st.poza}
                      contentFit="cover"
                      transition={200}
                      cachePolicy="disk"
                    />
                    <Text style={st.pozaEticheta}>
                      {i === 0 ? 'Poziție inițială' : 'Poziție finală'}
                    </Text>
                  </View>
                ))}
              </View>

              <Card style={st.seturiCard}>
                <View style={st.capRand}>
                  <Text style={st.sectiuneTitlu}>Seturi</Text>
                  <Segmente
                    total={exercitiu.seturi.length}
                    facute={exercitiu.seturi.filter((s) => s.finalizat).length}
                  />
                </View>

                {ultima !== null ? (
                  <Text style={st.anterior}>
                    Data trecută: {greutateScurta(ultima, unitati)} {numeUnitate(unitati)}
                  </Text>
                ) : (
                  <Text style={st.anterior}>Primul antrenament cu acest exercițiu</Text>
                )}

                <View style={st.capTabel}>
                  <Text style={[st.capText, st.colSet]}>Set</Text>
                  <Text style={[st.capText, st.colCamp]}>{numeUnitate(unitati)}</Text>
                  <Text style={[st.capText, st.colCamp]}>rep</Text>
                  <View style={st.colBifa} />
                </View>

                {exercitiu.seturi.map((s) => (
                  <View key={s.id} style={[st.setRand, s.finalizat && st.setRandFacut]}>
                    <Pressable
                      onLongPress={() => stergeSet(s.id)}
                      style={st.colSet}
                      hitSlop={6}>
                      <Text style={st.setIndex}>{s.index}</Text>
                    </Pressable>
                    <TextInput
                      value={tastat[s.id] ?? campGreutate(s.greutate, unitati)}
                      onChangeText={(t) => {
                        setTastat((v) => ({ ...v, [s.id]: t }));
                        modificaSet(s.id, { greutate: citesteGreutate(t, unitati) });
                      }}
                      onBlur={() =>
                        setTastat(({ [s.id]: _, ...rest }) => rest)
                      }
                      keyboardType="decimal-pad"
                      placeholder={ultima ? greutateScurta(ultima, unitati) : '0'}
                      placeholderTextColor={culori.textTertiar}
                      style={[st.setCamp, st.colCamp]}
                    />
                    <TextInput
                      value={s.repetari ? String(s.repetari) : ''}
                      onChangeText={(t) => modificaSet(s.id, { repetari: Number(t) || 0 })}
                      keyboardType="number-pad"
                      placeholder="0"
                      placeholderTextColor={culori.textTertiar}
                      style={[st.setCamp, st.colCamp]}
                    />
                    <Pressable
                      onPress={() => bifeaza(s)}
                      hitSlop={8}
                      style={[st.bifa, s.finalizat && st.bifaPlina]}>
                      <Ionicons
                        name="checkmark"
                        size={17}
                        color={s.finalizat ? culori.peAccent : culori.textTertiar}
                      />
                    </Pressable>
                  </View>
                ))}

                <Pressable onPress={adaugaSet} style={st.adaugaSet}>
                  <Ionicons name="add" size={16} color={culori.accent} />
                  <Text style={st.adaugaSetText}>Adaugă set</Text>
                </Pressable>
              </Card>

              <Card style={st.instructiuni}>
                <Text style={st.sectiuneTitlu}>Cum se execută</Text>
                {def.pasi.map((p, i) => (
                  <View key={i} style={st.pasRand}>
                    <Text style={st.pasNumar}>{i + 1}</Text>
                    <Text style={st.pasText}>{p}</Text>
                  </View>
                ))}
                <View style={st.notaBloc}>
                  <Ionicons name="fitness-outline" size={15} color={culori.accent} />
                  <Text style={st.notaText}>{def.respiratie}</Text>
                </View>
                <Pressable
                  onPress={() => router.push(`/exercitiu/${def.id}`)}
                  style={st.detaliiLink}>
                  <Text style={st.detaliiText}>Vezi toate detaliile</Text>
                  <Ionicons name="chevron-forward" size={14} color={culori.accent} />
                </Pressable>
              </Card>

              <Card style={st.seturiCard}>
                <Pressable
                  onPress={() => setNotitaDeschisa((v) => !v)}
                  style={st.capRand}>
                  <Text style={st.sectiuneTitlu}>Notiță personală</Text>
                  <Ionicons
                    name={notitaDeschisa ? 'chevron-up' : 'chevron-down'}
                    size={16}
                    color={culori.textSecundar}
                  />
                </Pressable>
                {notitaDeschisa ? (
                  <TextInput
                    value={exercitiu.notita}
                    onChangeText={(t) =>
                      salveaza({
                        ...sesiune,
                        exercitii: sesiune.exercitii.map((e) =>
                          e.id === exercitiu.id ? { ...e, notita: t } : e,
                        ),
                      })
                    }
                    placeholder="ex. am mărit greutatea cu 2,5 kg, senzație bună"
                    placeholderTextColor={culori.textTertiar}
                    multiline
                    style={st.notitaInput}
                  />
                ) : exercitiu.notita ? (
                  <Text style={st.notitaPreview} numberOfLines={2}>
                    {exercitiu.notita}
                  </Text>
                ) : null}
              </Card>

              <View style={st.actiuniSecundare}>
                <Pressable
                  onPress={() => {
                    setInlocuieste(true);
                    setAlegeDeschis(true);
                  }}
                  style={st.actiuneMica}>
                  <Ionicons name="swap-horizontal" size={17} color={culori.textSecundar} />
                  <Text style={st.actiuneMicaText}>Înlocuiește</Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    setInlocuieste(false);
                    setAlegeDeschis(true);
                  }}
                  style={st.actiuneMica}>
                  <Ionicons name="add-circle-outline" size={17} color={culori.textSecundar} />
                  <Text style={st.actiuneMicaText}>Adaugă</Text>
                </Pressable>
                <Pressable onPress={scoateExercitiu} style={st.actiuneMica}>
                  <Ionicons name="remove-circle-outline" size={17} color={culori.eroare} />
                  <Text style={[st.actiuneMicaText, { color: culori.eroare }]}>Scoate</Text>
                </Pressable>
              </View>
            </>
          ) : null}

          <Buton titlu="Renunță la antrenament" varianta="pericol" onPress={renunta} />
        </ScrollView>
      )}

      {pauzaRamasa !== null ? (
        <View style={st.cronoPauza}>
          <View style={st.cronoRand}>
            <Ionicons name="timer-outline" size={20} color={culori.accent} />
            <View style={st.flex}>
              <Text style={st.cronoTitlu}>Pauză · {formatDurata(pauzaRamasa)}</Text>
              <Text style={st.cronoSub}>Set finalizat. Respiră și pregătește-te.</Text>
            </View>
            <Pressable
              onPress={() => {
                setPauzaExpira((p) => (p === null ? null : p + 30_000));
                void anuleaza(notificarePauza.current).then(async () => {
                  notificarePauza.current = await programeazaFinalPauza(pauzaRamasa + 30);
                });
              }}
              style={st.cronoButon}>
              <Text style={st.cronoButonText}>+30s</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setPauzaExpira(null);
                void anuleaza(notificarePauza.current);
                notificarePauza.current = null;
              }}
              style={st.cronoButon}>
              <Text style={st.cronoButonText}>Sari</Text>
            </Pressable>
          </View>
          <BaraProgres
            valoare={
              exercitiu ? 1 - pauzaRamasa / Math.max(1, exercitiu.pauzaSec) : 0
            }
            inaltime={4}
          />
        </View>
      ) : null}

      {total > 0 ? (
        <View style={st.subsol}>
          <Pressable
            onPress={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            style={[st.nav, index === 0 && st.navStins]}>
            <Ionicons name="chevron-back" size={20} color={culori.text} />
          </Pressable>
          {index === total - 1 ? (
            <Buton titlu="Termină antrenamentul" icona="flag" onPress={termina} style={st.flex} />
          ) : (
            <Buton
              titlu="Exercițiul următor"
              icona="arrow-forward"
              onPress={() => setIndex((i) => Math.min(total - 1, i + 1))}
              style={st.flex}
            />
          )}
          <Pressable
            onPress={() => setIndex((i) => Math.min(total - 1, i + 1))}
            disabled={index === total - 1}
            style={[st.nav, index === total - 1 && st.navStins]}>
            <Ionicons name="chevron-forward" size={20} color={culori.text} />
          </Pressable>
        </View>
      ) : null}

      <Modal visible={alegeDeschis} animationType="slide" onRequestClose={() => setAlegeDeschis(false)}>
        <AlegeExercitiu
          titlu={inlocuieste ? 'Înlocuiește exercițiul' : 'Adaugă exercițiu'}
          onAlege={adaugaExercitiu}
          onInchide={() => {
            setAlegeDeschis(false);
            setInlocuieste(false);
          }}
        />
      </Modal>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  ecran: { backgroundColor: culori.fundal, flex: 1 },
  flex: { flex: 1 },

  antet: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spatii.m,
    paddingHorizontal: spatii.l,
    paddingVertical: spatii.m,
  },
  antetButon: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.pastila,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  antetButonActiv: { backgroundColor: culori.accent },
  antetMijloc: { flex: 1 },
  antetTitlu: { color: culori.text, fontSize: 15.5, fontWeight: '800' },
  antetSub: { color: culori.textSecundar, fontSize: 12, marginTop: 2 },

  pauzaBanner: {
    alignItems: 'center',
    backgroundColor: culori.card,
    flexDirection: 'row',
    gap: spatii.s,
    justifyContent: 'center',
    paddingVertical: spatii.s,
  },
  pauzaBannerText: { color: culori.avertisment, fontSize: 12.5, fontWeight: '700' },

  continut: { gap: spatii.m, padding: spatii.l, paddingBottom: spatii.xxl },

  gol: { alignItems: 'center', flex: 1, gap: spatii.s, justifyContent: 'center', padding: spatii.xl },
  golTitlu: { ...T.titlu, marginTop: spatii.s },
  golText: { color: culori.textSecundar, fontSize: 14, textAlign: 'center' },
  golButon: { marginTop: spatii.m, paddingHorizontal: spatii.xl },

  progresBloc: { gap: spatii.s },
  progresRand: { flexDirection: 'row', justifyContent: 'space-between' },
  progresText: { color: culori.textSecundar, fontSize: 12.5, fontWeight: '700' },
  progresProcent: { color: culori.accent, fontSize: 12.5, fontWeight: '800' },

  numeBloc: { gap: spatii.s },
  numeExercitiu: { ...T.titluMare },
  etichete: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },

  poze: { flexDirection: 'row', gap: spatii.s },
  pozaCutie: { flex: 1, gap: 6 },
  poza: {
    backgroundColor: culori.camp,
    borderRadius: raze.mediu,
    height: 132,
    width: '100%',
  },
  pozaEticheta: {
    color: culori.textTertiar,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },

  seturiCard: { gap: spatii.s },
  capRand: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  sectiuneTitlu: { ...T.sectiune },
  anterior: { color: culori.textSecundar, fontSize: 12.5 },

  capTabel: { flexDirection: 'row', gap: spatii.s, marginTop: spatii.s },
  capText: { color: culori.textTertiar, fontSize: 10.5, fontWeight: '700' },
  colSet: { alignItems: 'center', width: 34 },
  // minWidth: 0 — fără el, lățimea intrinsecă a inputului împinge bifa în afara ecranului
  colCamp: { flex: 1, minWidth: 0, textAlign: 'center' },
  colBifa: { width: 38 },

  setRand: {
    alignItems: 'center',
    backgroundColor: culori.camp,
    borderRadius: raze.mic,
    flexDirection: 'row',
    gap: spatii.s,
    paddingHorizontal: 6,
    paddingVertical: 6,
  },
  setRandFacut: { backgroundColor: culori.accentStins },
  setIndex: { color: culori.textSecundar, fontSize: 13, fontWeight: '800' },
  setCamp: {
    backgroundColor: culori.cardRidicat,
    borderRadius: 8,
    color: culori.text,
    fontSize: 15,
    fontWeight: '700',
    paddingVertical: 9,
    textAlign: 'center',
  },
  bifa: {
    alignItems: 'center',
    backgroundColor: culori.cardRidicat,
    borderRadius: 9,
    height: 36,
    justifyContent: 'center',
    width: 38,
  },
  bifaPlina: { backgroundColor: culori.accent },
  adaugaSet: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
    justifyContent: 'center',
    paddingVertical: spatii.s,
  },
  adaugaSetText: { color: culori.accent, fontSize: 13, fontWeight: '700' },

  instructiuni: { gap: spatii.s },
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
  notaBloc: {
    backgroundColor: culori.camp,
    borderRadius: raze.mic,
    flexDirection: 'row',
    gap: spatii.s,
    marginTop: spatii.xs,
    padding: spatii.m,
  },
  notaText: { color: culori.textSecundar, flex: 1, fontSize: 12.5, lineHeight: 18 },
  detaliiLink: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 3,
    marginTop: spatii.xs,
  },
  detaliiText: { color: culori.accent, fontSize: 13, fontWeight: '700' },

  notitaInput: {
    backgroundColor: culori.camp,
    borderRadius: raze.mic,
    color: culori.text,
    fontSize: 14,
    minHeight: 72,
    padding: spatii.m,
    textAlignVertical: 'top',
  },
  notitaPreview: { color: culori.textSecundar, fontSize: 13 },

  actiuniSecundare: { flexDirection: 'row', gap: spatii.s },
  actiuneMica: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.mediu,
    flex: 1,
    gap: 5,
    paddingVertical: spatii.m,
  },
  actiuneMicaText: { color: culori.textSecundar, fontSize: 11.5, fontWeight: '700' },

  subsol: {
    alignItems: 'center',
    borderTopColor: culori.margine,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: spatii.s,
    padding: spatii.m,
  },
  nav: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.mediu,
    height: 48,
    justifyContent: 'center',
    width: 44,
  },
  navStins: { opacity: 0.35 },

  cronoPauza: {
    backgroundColor: culori.cardRidicat,
    borderTopColor: culori.accent,
    borderTopWidth: 2,
    gap: spatii.s,
    padding: spatii.l,
  },
  cronoRand: { alignItems: 'center', flexDirection: 'row', gap: spatii.m },
  cronoTitlu: { color: culori.text, fontSize: 15, fontWeight: '800' },
  cronoSub: { color: culori.textSecundar, fontSize: 12, marginTop: 2 },
  cronoButon: {
    backgroundColor: culori.camp,
    borderRadius: raze.mic,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  cronoButonText: { color: culori.text, fontSize: 12, fontWeight: '700' },
});
