import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { aziISO, dataISO, useDepozit } from '@/date/depozit';
import { dupaId, urlPoza } from '@/date/exercitii';
import { NUME_GRUPA, ZILE_SCURT, dataScurta, ziISO } from '@/date/taxonomie';
import { Plan, Sesiune, ZiPlan } from '@/date/tipuri';
import { durataEstimataMin, grupeDinZi, numeZi } from '@/logica/plan';
import { formatMinute, seturiFinalizate, volumSesiune } from '@/logica/sesiune';
import { formatVolum, useUnitati } from '@/logica/unitati';
import { culori, raze, spatii, text as T, umbra } from '@/tema';
import { BaraProgres, Buton, Card, Eticheta, Gol, Incarcare } from '@/ui';

type Zi = { iso: string; zi: number; numarZi: number; antrenament: boolean; facut: boolean };

export default function Acasa() {
  const router = useRouter();
  const { date, gata, reincarca } = useDepozit((d) => ({
    profil: d.profil,
    planuri: d.planuri,
    sesiuni: d.sesiuni,
    sesiuneActiva: d.sesiuneActiva,
    recorduri: d.recorduri,
  }));

  const unitati = useUnitati();

  useFocusEffect(useCallback(() => reincarca(), [reincarca]));

  const planActiv = useMemo<Plan | null>(
    () => date?.planuri.find((p) => p.activ) ?? date?.planuri[0] ?? null,
    [date],
  );

  const saptamana = useMemo<Zi[]>(() => {
    if (!date) return [];
    const azi = new Date();
    const luni = new Date(azi);
    luni.setDate(azi.getDate() - (ziISO(azi) - 1));
    const facute = new Set(date.sesiuni.filter((s) => s.finalizata).map((s) => s.data));

    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(luni);
      d.setDate(luni.getDate() + i);
      const iso = dataISO(d);
      const ziPlan = planActiv?.zile.find((z) => z.ziSaptamanii === i + 1);
      return {
        iso,
        zi: i + 1,
        numarZi: d.getDate(),
        antrenament: !!ziPlan && !ziPlan.odihna,
        facut: facute.has(iso),
      };
    });
  }, [date, planActiv]);

  if (!gata || !date) return <Incarcare />;

  const profil = date.profil;
  const azi = aziISO();
  const ziAzi = ziISO(new Date());
  const ziPlanAzi: ZiPlan | undefined = planActiv?.zile.find((z) => z.ziSaptamanii === ziAzi);
  const faraOdihna = ziPlanAzi && !ziPlanAzi.odihna ? ziPlanAzi : null;

  const sesiuniFinalizate = date.sesiuni.filter((s) => s.finalizata);
  const ultima: Sesiune | undefined = [...sesiuniFinalizate].sort((a, b) =>
    b.data.localeCompare(a.data),
  )[0];
  const facutAzi = sesiuniFinalizate.some((s) => s.data === azi);

  const urmatoarea = planActiv
    ? (() => {
        for (let i = facutAzi ? 1 : 0; i < 8; i++) {
          const zi = ((ziAzi - 1 + i) % 7) + 1;
          const z = planActiv.zile.find((x) => x.ziSaptamanii === zi);
          if (z && !z.odihna && !(i === 0 && facutAzi)) return { zi: z, peste: i };
        }
        return null;
      })()
    : null;

  const planificateSapt = saptamana.filter((z) => z.antrenament).length;
  const facuteSapt = saptamana.filter((z) => z.facut).length;
  const volumSapt = sesiuniFinalizate
    .filter((s) => saptamana.some((z) => z.iso === s.data))
    .reduce((t, s) => t + volumSesiune(s), 0);
  const seturiSapt = sesiuniFinalizate
    .filter((s) => saptamana.some((z) => z.iso === s.data))
    .reduce((t, s) => t + seturiFinalizate(s), 0);

  const primaPoza = faraOdihna?.exercitii
    .map((e) => dupaId(e.exercitiuId)?.poze[0])
    .find(Boolean);

  const salut = (() => {
    const h = new Date().getHours();
    if (h < 11) return 'Bună dimineața';
    if (h < 18) return 'Bună ziua';
    return 'Bună seara';
  })();

  return (
    <SafeAreaView style={st.ecran} edges={['top']}>
      <ScrollView contentContainerStyle={st.continut} showsVerticalScrollIndicator={false}>
        <View style={st.antet}>
          <View style={st.marca}>
            <View style={st.logo}>
              <Ionicons name="flash" size={18} color={culori.peAccent} />
            </View>
            <Text style={st.numeApp}>FORȚĂ</Text>
          </View>
          <Pressable onPress={() => router.push('/profil')} style={st.avatar} hitSlop={8}>
            <Text style={st.avatarText}>
              {(profil?.nume ?? '?').trim().charAt(0).toUpperCase()}
            </Text>
          </Pressable>
        </View>

        <View style={st.salutBloc}>
          <Text style={st.salut}>{salut},</Text>
          <Text style={st.nume}>{profil?.nume ?? 'sportiv'}</Text>
        </View>

        {date.sesiuneActiva ? (
          <Card style={st.reluare} onPress={() => router.push('/antrenament')}>
            <View style={st.reluareRand}>
              <Ionicons name="play-circle" size={26} color={culori.accent} />
              <View style={st.flex}>
                <Text style={st.reluareTitlu}>Antrenament în desfășurare</Text>
                <Text style={st.reluareSub}>{date.sesiuneActiva.nume} · apasă pentru a relua</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={culori.textSecundar} />
            </View>
          </Card>
        ) : null}

        <Card style={st.calendar}>
          <View style={st.zile}>
            {saptamana.map((z, i) => {
              const esteAzi = z.iso === azi;
              return (
                <View key={z.iso} style={st.ziCol}>
                  <Text style={[st.ziLitera, esteAzi && st.ziLiteraAzi]}>{ZILE_SCURT[i]}</Text>
                  <View
                    style={[
                      st.ziCerc,
                      z.antrenament && st.ziCercPlan,
                      z.facut && st.ziCercFacut,
                      esteAzi && st.ziCercAzi,
                    ]}>
                    {z.facut ? (
                      <Ionicons name="checkmark" size={15} color={culori.peAccent} />
                    ) : (
                      <Text
                        style={[
                          st.ziNumar,
                          z.antrenament && st.ziNumarPlan,
                          esteAzi && st.ziNumarAzi,
                        ]}>
                        {z.numarZi}
                      </Text>
                    )}
                  </View>
                  <View style={[st.punct, z.antrenament && st.punctPlin]} />
                </View>
              );
            })}
          </View>
        </Card>

        {!planActiv ? (
          <Gol
            icona="calendar-outline"
            titlu="Niciun plan activ"
            mesaj="Creează sau generează un plan ca să îți apară antrenamentul zilei aici."
            actiune={{ titlu: 'Mergi la Plan', onPress: () => router.push('/plan') }}
          />
        ) : faraOdihna ? (
          <View style={st.sectiune}>
            <Text style={st.sectiuneTitlu}>Antrenamentul de azi</Text>
            <Card style={st.cardAzi}>
              {primaPoza ? (
                <Image
                  source={{ uri: urlPoza(primaPoza) }}
                  style={st.poza}
                  contentFit="cover"
                  transition={200}
                  cachePolicy="disk"
                />
              ) : (
                <View style={[st.poza, st.pozaGoala]}>
                  <Ionicons name="barbell" size={36} color={culori.textTertiar} />
                </View>
              )}
              <View style={st.cardAziBody}>
                <Text style={st.cardAziTitlu}>{numeZi(faraOdihna)}</Text>
                <View style={st.etichete}>
                  {grupeDinZi(faraOdihna)
                    .slice(0, 4)
                    .map((g) => (
                      <Eticheta key={g} titlu={NUME_GRUPA[g]} />
                    ))}
                </View>
                <View style={st.meta}>
                  <View style={st.metaItem}>
                    <Ionicons name="list" size={15} color={culori.textSecundar} />
                    <Text style={st.metaText}>{faraOdihna.exercitii.length} exerciții</Text>
                  </View>
                  <View style={st.metaItem}>
                    <Ionicons name="time-outline" size={15} color={culori.textSecundar} />
                    <Text style={st.metaText}>~{durataEstimataMin(faraOdihna)} min</Text>
                  </View>
                  {facutAzi ? (
                    <View style={st.metaItem}>
                      <Ionicons name="checkmark-circle" size={15} color={culori.accent} />
                      <Text style={[st.metaText, { color: culori.accent }]}>finalizat</Text>
                    </View>
                  ) : null}
                </View>
                <Buton
                  titlu={facutAzi ? 'Mai fă un antrenament' : 'Începe antrenamentul'}
                  icona="play"
                  varianta={facutAzi ? 'secundar' : 'primar'}
                  onPress={() =>
                    router.push({
                      pathname: '/antrenament',
                      params: { planId: planActiv.id, ziId: faraOdihna.id },
                    })
                  }
                  style={st.butonAzi}
                />
              </View>
            </Card>
          </View>
        ) : (
          <Card style={st.odihna}>
            <View style={st.odihnaCerc}>
              <Ionicons name="moon" size={22} color={culori.accent} />
            </View>
            <Text style={st.odihnaTitlu}>Azi e zi de odihnă</Text>
            <Text style={st.odihnaText}>
              Recuperarea face parte din antrenament. Dacă vrei totuși să te miști, poți
              porni o sesiune liberă.
            </Text>
            <Buton
              titlu="Antrenament liber"
              icona="add"
              varianta="fantoma"
              onPress={() => router.push({ pathname: '/antrenament', params: { liber: '1' } })}
              style={st.odihnaButon}
            />
          </Card>
        )}

        <View style={st.sectiune}>
          <Text style={st.sectiuneTitlu}>Progresul săptămânii</Text>
          <Card>
            <View style={st.progresRand}>
              <Text style={st.progresText}>
                {facuteSapt} din {planificateSapt || '—'} antrenamente
              </Text>
              <Text style={st.progresProcent}>
                {planificateSapt ? Math.round((facuteSapt / planificateSapt) * 100) : 0}%
              </Text>
            </View>
            <BaraProgres valoare={planificateSapt ? facuteSapt / planificateSapt : 0} />
            <View style={st.cifre}>
              <View style={st.cifra}>
                <Text style={st.cifraValoare}>{formatVolum(volumSapt, unitati)}</Text>
                <Text style={st.cifraEticheta}>volum</Text>
              </View>
              <View style={st.separator} />
              <View style={st.cifra}>
                <Text style={st.cifraValoare}>{seturiSapt}</Text>
                <Text style={st.cifraEticheta}>seturi</Text>
              </View>
              <View style={st.separator} />
              <View style={st.cifra}>
                <Text style={st.cifraValoare}>{date.recorduri.length}</Text>
                <Text style={st.cifraEticheta}>recorduri</Text>
              </View>
            </View>
          </Card>
        </View>

        <View style={st.sectiune}>
          <Text style={st.sectiuneTitlu}>Activitate</Text>
          <View style={st.douaCarduri}>
            <Card
              style={st.flex}
              onPress={ultima ? () => router.push({ pathname: '/rezumat/[id]', params: { id: ultima.id } }) : undefined}>
              <Text style={st.miniEticheta}>Ultimul antrenament</Text>
              {ultima ? (
                <>
                  <Text style={st.miniTitlu} numberOfLines={1}>
                    {ultima.nume}
                  </Text>
                  <Text style={st.miniSub}>
                    {dataScurta(ultima.data)} · {formatMinute(ultima.durataSec)}
                  </Text>
                </>
              ) : (
                <Text style={st.miniSub}>Încă niciunul</Text>
              )}
            </Card>
            <Card style={st.flex}>
              <Text style={st.miniEticheta}>Următorul</Text>
              {urmatoarea ? (
                <>
                  <Text style={st.miniTitlu} numberOfLines={1}>
                    {numeZi(urmatoarea.zi)}
                  </Text>
                  <Text style={st.miniSub}>
                    {urmatoarea.peste === 0
                      ? 'azi'
                      : urmatoarea.peste === 1
                        ? 'mâine'
                        : `peste ${urmatoarea.peste} zile`}
                  </Text>
                </>
              ) : (
                <Text style={st.miniSub}>Fără plan</Text>
              )}
            </Card>
          </View>
        </View>

        <View style={st.sectiune}>
          <Text style={st.sectiuneTitlu}>Acces rapid</Text>
          <View style={st.rapide}>
            {(
              [
                { t: 'Antrenament liber', i: 'play-circle-outline', r: '/antrenament?liber=1' },
                { t: 'Hartă musculară', i: 'body-outline', r: '/harta' },
                { t: 'Recorduri', i: 'trophy-outline', r: '/recorduri' },
                { t: 'Istoric', i: 'time-outline', r: '/istoric' },
                { t: 'Măsurători', i: 'resize-outline', r: '/masuratori' },
                { t: 'Antrenor AI', i: 'sparkles-outline', r: '/antrenor' },
              ] as const
            ).map((a) => (
              <Pressable
                key={a.t}
                onPress={() => router.push(a.r as never)}
                style={({ pressed }) => [st.rapid, pressed && { opacity: 0.7 }]}>
                <View style={st.rapidCerc}>
                  <Ionicons name={a.i} size={20} color={culori.accent} />
                </View>
                <Text style={st.rapidText} numberOfLines={2}>
                  {a.t}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  ecran: { backgroundColor: culori.fundal, flex: 1 },
  continut: { gap: spatii.xl, padding: spatii.l, paddingBottom: spatii.xxl },
  flex: { flex: 1 },

  antet: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  marca: { alignItems: 'center', flexDirection: 'row', gap: spatii.s },
  logo: {
    alignItems: 'center',
    backgroundColor: culori.accent,
    borderRadius: raze.mic,
    height: 30,
    justifyContent: 'center',
    width: 30,
  },
  numeApp: { color: culori.text, fontSize: 17, fontWeight: '900', letterSpacing: 1.5 },
  avatar: {
    alignItems: 'center',
    backgroundColor: culori.cardRidicat,
    borderRadius: raze.pastila,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  avatarText: { color: culori.accent, fontSize: 16, fontWeight: '800' },

  salutBloc: { gap: 2, marginTop: -spatii.s },
  salut: { color: culori.textSecundar, fontSize: 15 },
  nume: { ...T.titluMare },

  reluare: { backgroundColor: culori.accentStins },
  reluareRand: { alignItems: 'center', flexDirection: 'row', gap: spatii.m },
  reluareTitlu: { color: culori.text, fontSize: 14.5, fontWeight: '800' },
  reluareSub: { color: culori.textSecundar, fontSize: 12.5, marginTop: 2 },

  calendar: { paddingHorizontal: spatii.m, paddingVertical: spatii.m },
  zile: { flexDirection: 'row', justifyContent: 'space-between' },
  ziCol: { alignItems: 'center', flex: 1, gap: 6 },
  ziLitera: { color: culori.textTertiar, fontSize: 11, fontWeight: '700' },
  ziLiteraAzi: { color: culori.accent },
  ziCerc: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: raze.pastila,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  ziCercPlan: { backgroundColor: culori.camp },
  ziCercFacut: { backgroundColor: culori.accent },
  ziCercAzi: { borderColor: culori.accent, borderWidth: 1.5 },
  ziNumar: { color: culori.textTertiar, fontSize: 13.5, fontWeight: '700' },
  ziNumarPlan: { color: culori.text },
  ziNumarAzi: { color: culori.text },
  punct: { backgroundColor: 'transparent', borderRadius: 3, height: 4, width: 4 },
  punctPlin: { backgroundColor: culori.accent },

  sectiune: { gap: spatii.m },
  sectiuneTitlu: { ...T.sectiune },

  cardAzi: { overflow: 'hidden', padding: 0, ...umbra },
  poza: { backgroundColor: culori.camp, height: 168, width: '100%' },
  pozaGoala: { alignItems: 'center', justifyContent: 'center' },
  cardAziBody: { gap: spatii.m, padding: spatii.l },
  cardAziTitlu: { ...T.titlu },
  etichete: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  meta: { flexDirection: 'row', flexWrap: 'wrap', gap: spatii.l },
  metaItem: { alignItems: 'center', flexDirection: 'row', gap: 5 },
  metaText: { color: culori.textSecundar, fontSize: 13, fontWeight: '600' },
  butonAzi: { marginTop: spatii.xs },

  odihna: { alignItems: 'center', gap: spatii.s },
  odihnaCerc: {
    alignItems: 'center',
    backgroundColor: culori.accentStins,
    borderRadius: raze.pastila,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  odihnaTitlu: { ...T.sectiune },
  odihnaText: {
    color: culori.textSecundar,
    fontSize: 13.5,
    lineHeight: 19,
    textAlign: 'center',
  },
  odihnaButon: { marginTop: spatii.s, paddingHorizontal: spatii.xl },

  progresRand: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spatii.m,
  },
  progresText: { color: culori.text, fontSize: 14.5, fontWeight: '700' },
  progresProcent: { color: culori.accent, fontSize: 15, fontWeight: '800' },
  cifre: { flexDirection: 'row', marginTop: spatii.l },
  cifra: { alignItems: 'center', flex: 1, gap: 3 },
  cifraValoare: { color: culori.text, fontSize: 16, fontWeight: '800' },
  cifraEticheta: { color: culori.textTertiar, fontSize: 11.5, fontWeight: '600' },
  separator: { backgroundColor: culori.margine, width: 1 },

  douaCarduri: { flexDirection: 'row', gap: spatii.m },
  miniEticheta: { color: culori.textTertiar, fontSize: 11.5, fontWeight: '700' },
  miniTitlu: { color: culori.text, fontSize: 14.5, fontWeight: '800', marginTop: 6 },
  miniSub: { color: culori.textSecundar, fontSize: 12.5, marginTop: 3 },

  rapide: { flexDirection: 'row', flexWrap: 'wrap', gap: spatii.m },
  rapid: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.mare,
    gap: spatii.s,
    paddingHorizontal: spatii.s,
    paddingVertical: spatii.l,
    width: '30.5%',
  },
  rapidCerc: {
    alignItems: 'center',
    backgroundColor: culori.accentStins,
    borderRadius: raze.pastila,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  rapidText: {
    color: culori.textSecundar,
    fontSize: 11.5,
    fontWeight: '700',
    textAlign: 'center',
  },
});
