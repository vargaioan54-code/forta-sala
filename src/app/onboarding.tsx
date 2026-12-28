import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { scrie } from '@/date/depozit';
import { ECHIPAMENTE, NIVELURI, OBIECTIVE } from '@/date/taxonomie';
import { EchipamentId, Nivel, Obiectiv, ProfilUtilizator } from '@/date/tipuri';
import { programeazaReamintiri } from '@/logica/notificari';
import { genereazaPlan } from '@/logica/plan';
import { culori, raze, spatii, text as T } from '@/tema';
import { BaraProgres, Buton, Camp, Card } from '@/ui';

const PASI = ['Cine ești', 'Nivel', 'Obiectiv', 'Program', 'Echipament'];

export default function Onboarding() {
  const router = useRouter();
  const [pas, setPas] = useState(0);

  const [nume, setNume] = useState('');
  const [varsta, setVarsta] = useState('');
  const [inaltime, setInaltime] = useState('');
  const [greutate, setGreutate] = useState('');
  const [nivel, setNivel] = useState<Nivel>('incepator');
  const [obiectiv, setObiectiv] = useState<Obiectiv>('masa');
  const [zile, setZile] = useState(3);
  const [minute, setMinute] = useState(60);
  const [echipamente, setEchipamente] = useState<EchipamentId[]>([
    'bara',
    'gantere',
    'aparat',
    'cablu',
    'corp',
    'bancă',
    'bara-fixa',
  ]);
  const [limitari, setLimitari] = useState('');
  const [salvez, setSalvez] = useState(false);

  const comutaEchipament = (id: EchipamentId) =>
    setEchipamente((e) => (e.includes(id) ? e.filter((x) => x !== id) : [...e, id]));

  const potContinua =
    pas === 0 ? nume.trim().length > 0 : pas === 4 ? echipamente.length > 0 : true;

  async function finalizeaza() {
    setSalvez(true);
    const profil: ProfilUtilizator = {
      nume: nume.trim(),
      varsta: Number(varsta) || 25,
      inaltimeCm: Number(inaltime) || 175,
      greutateKg: Number(greutate) || 75,
      nivel,
      obiectiv,
      zilePeSaptamana: zile,
      minutePeSesiune: minute,
      echipamente,
      limitari: limitari.trim(),
      creatLa: new Date().toISOString(),
    };
    const plan = genereazaPlan(profil);
    await scrie((d) => ({
      ...d,
      profil,
      planuri: [...d.planuri.map((p) => ({ ...p, activ: false })), plan],
    }));
    await programeazaReamintiri(plan);
    router.replace('/');
  }

  return (
    <SafeAreaView style={st.ecran} edges={['top', 'bottom']}>
      <View style={st.antet}>
        {pas > 0 ? (
          <Pressable onPress={() => setPas(pas - 1)} hitSlop={10} style={st.inapoi}>
            <Ionicons name="chevron-back" size={22} color={culori.text} />
          </Pressable>
        ) : (
          <View style={st.inapoi} />
        )}
        <View style={st.antetMijloc}>
          <Text style={st.pasText}>
            Pasul {pas + 1} din {PASI.length} · {PASI[pas]}
          </Text>
          <BaraProgres valoare={(pas + 1) / PASI.length} inaltime={6} />
        </View>
      </View>

      <ScrollView contentContainerStyle={st.continut} keyboardShouldPersistTaps="handled">
        {pas === 0 ? (
          <>
            <Text style={st.titlu}>Bine ai venit în FORȚĂ</Text>
            <Text style={st.subtitlu}>
              Câteva întrebări ca să îți construim un plan potrivit pentru tine.
            </Text>
            <Camp
              eticheta="Numele tău"
              value={nume}
              onChangeText={setNume}
              placeholder="ex. Ioan"
              style={st.camp}
            />
            <Camp
              eticheta="Vârsta"
              value={varsta}
              onChangeText={setVarsta}
              keyboardType="number-pad"
              placeholder="25"
              sufix="ani"
              style={st.camp}
            />
            <View style={st.rand}>
              <Camp
                eticheta="Înălțime"
                value={inaltime}
                onChangeText={setInaltime}
                keyboardType="number-pad"
                placeholder="175"
                sufix="cm"
                style={st.jumatate}
              />
              <Camp
                eticheta="Greutate"
                value={greutate}
                onChangeText={setGreutate}
                keyboardType="decimal-pad"
                placeholder="75"
                sufix="kg"
                style={st.jumatate}
              />
            </View>
          </>
        ) : null}

        {pas === 1 ? (
          <>
            <Text style={st.titlu}>Ce nivel ai?</Text>
            <Text style={st.subtitlu}>
              Nivelul stabilește ce exerciții intră în plan și câte pe antrenament.
            </Text>
            {NIVELURI.map((n) => (
              <Card
                key={n.id}
                onPress={() => setNivel(n.id)}
                style={[st.optiune, nivel === n.id && st.optiuneActiva]}>
                <View style={st.optiuneRand}>
                  <View style={st.optiuneText}>
                    <Text style={st.optiuneTitlu}>{n.nume}</Text>
                    <Text style={st.optiuneDesc}>{n.descriere}</Text>
                  </View>
                  <Ionicons
                    name={nivel === n.id ? 'radio-button-on' : 'radio-button-off'}
                    size={22}
                    color={nivel === n.id ? culori.accent : culori.textTertiar}
                  />
                </View>
              </Card>
            ))}
          </>
        ) : null}

        {pas === 2 ? (
          <>
            <Text style={st.titlu}>Care e obiectivul tău?</Text>
            <Text style={st.subtitlu}>
              Setează seriile, repetările și pauzele din planul generat.
            </Text>
            {OBIECTIVE.map((o) => (
              <Card
                key={o.id}
                onPress={() => setObiectiv(o.id)}
                style={[st.optiune, obiectiv === o.id && st.optiuneActiva]}>
                <View style={st.optiuneRand}>
                  <View
                    style={[st.iconaCerc, obiectiv === o.id && st.iconaCercActiv]}>
                    <Ionicons
                      name={o.icona}
                      size={20}
                      color={obiectiv === o.id ? culori.accent : culori.textSecundar}
                    />
                  </View>
                  <View style={st.optiuneText}>
                    <Text style={st.optiuneTitlu}>{o.nume}</Text>
                    <Text style={st.optiuneDesc}>{o.descriere}</Text>
                  </View>
                </View>
              </Card>
            ))}
          </>
        ) : null}

        {pas === 3 ? (
          <>
            <Text style={st.titlu}>Cât timp ai la dispoziție?</Text>
            <Text style={st.subtitlu}>Poți schimba oricând din Profil.</Text>

            <Text style={st.eticheta}>Zile pe săptămână</Text>
            <View style={st.grila}>
              {[1, 2, 3, 4, 5, 6].map((z) => (
                <Pressable
                  key={z}
                  onPress={() => setZile(z)}
                  style={[st.patrat, zile === z && st.patratActiv]}>
                  <Text style={[st.patratText, zile === z && st.patratTextActiv]}>{z}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={st.eticheta}>Minute pe antrenament</Text>
            <View style={st.grila}>
              {[30, 45, 60, 75, 90, 120].map((m) => (
                <Pressable
                  key={m}
                  onPress={() => setMinute(m)}
                  style={[st.patrat, st.patratLat, minute === m && st.patratActiv]}>
                  <Text style={[st.patratText, minute === m && st.patratTextActiv]}>{m}</Text>
                </Pressable>
              ))}
            </View>
          </>
        ) : null}

        {pas === 4 ? (
          <>
            <Text style={st.titlu}>Ce echipament ai?</Text>
            <Text style={st.subtitlu}>
              Alegem doar exerciții pe care le poți face efectiv.
            </Text>
            <View style={st.chipuri}>
              {ECHIPAMENTE.map((e) => {
                const activ = echipamente.includes(e.id);
                return (
                  <Pressable
                    key={e.id}
                    onPress={() => comutaEchipament(e.id)}
                    style={[st.chip, activ && st.chipActiv]}>
                    {activ ? (
                      <Ionicons name="checkmark" size={14} color={culori.peAccent} />
                    ) : null}
                    <Text style={[st.chipText, activ && st.chipTextActiv]}>{e.nume}</Text>
                  </Pressable>
                );
              })}
            </View>
            <Camp
              eticheta="Limitări fizice sau accidentări (opțional)"
              value={limitari}
              onChangeText={setLimitari}
              placeholder="ex. durere la umărul drept"
              multiline
              style={st.camp}
            />
            <Text style={st.nota}>
              Informația rămâne pe telefonul tău. Dacă ai o accidentare, consultă un
              specialist înainte de a relua antrenamentele.
            </Text>
          </>
        ) : null}
      </ScrollView>

      <View style={st.subsol}>
        <Buton
          titlu={pas === PASI.length - 1 ? 'Generează planul' : 'Continuă'}
          icona={pas === PASI.length - 1 ? 'sparkles' : 'arrow-forward'}
          dezactivat={!potContinua || salvez}
          onPress={() => (pas === PASI.length - 1 ? finalizeaza() : setPas(pas + 1))}
        />
      </View>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  ecran: { backgroundColor: culori.fundal, flex: 1 },
  antet: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spatii.s,
    paddingHorizontal: spatii.l,
    paddingVertical: spatii.m,
  },
  inapoi: { width: 28 },
  antetMijloc: { flex: 1, gap: 6 },
  pasText: { color: culori.textSecundar, fontSize: 12, fontWeight: '700' },

  continut: { gap: spatii.m, padding: spatii.l, paddingBottom: spatii.xxl },
  titlu: { ...T.titluMare },
  subtitlu: {
    color: culori.textSecundar,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: spatii.s,
  },
  camp: { marginTop: spatii.xs },
  rand: { flexDirection: 'row', gap: spatii.m },
  jumatate: { flex: 1 },

  optiune: { borderColor: 'transparent', borderWidth: 1.5 },
  optiuneActiva: { borderColor: culori.accent },
  optiuneRand: { alignItems: 'center', flexDirection: 'row', gap: spatii.m },
  optiuneText: { flex: 1, gap: 3 },
  optiuneTitlu: { ...T.corpTare },
  optiuneDesc: { color: culori.textSecundar, fontSize: 12.5, lineHeight: 17 },
  iconaCerc: {
    alignItems: 'center',
    backgroundColor: culori.camp,
    borderRadius: raze.pastila,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  iconaCercActiv: { backgroundColor: culori.accentStins },

  eticheta: {
    color: culori.textSecundar,
    fontSize: 12,
    fontWeight: '700',
    marginTop: spatii.s,
  },
  grila: { flexDirection: 'row', flexWrap: 'wrap', gap: spatii.s },
  patrat: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.mediu,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  patratLat: { width: 68 },
  patratActiv: { backgroundColor: culori.accent },
  patratText: { color: culori.text, fontSize: 16, fontWeight: '800' },
  patratTextActiv: { color: culori.peAccent },

  chipuri: { flexDirection: 'row', flexWrap: 'wrap', gap: spatii.s },
  chip: {
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.pastila,
    flexDirection: 'row',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  chipActiv: { backgroundColor: culori.accent },
  chipText: { color: culori.textSecundar, fontSize: 13, fontWeight: '700' },
  chipTextActiv: { color: culori.peAccent },
  nota: { color: culori.textTertiar, fontSize: 12, lineHeight: 17 },

  subsol: {
    borderTopColor: culori.margine,
    borderTopWidth: 1,
    padding: spatii.l,
  },
});
