import Ionicons from '@expo/vector-icons/Ionicons';
import * as Clipboard from 'expo-clipboard';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { exportaJSON, resetTot, scrie, useDepozit } from '@/date/depozit';
import {
  ECHIPAMENTE,
  NIVELURI,
  NUME_NIVEL,
  NUME_OBIECTIV,
  OBIECTIVE,
} from '@/date/taxonomie';
import { EchipamentId, Nivel, Obiectiv, Preferinte } from '@/date/tipuri';
import { anuleazaTot, programeazaReamintiri } from '@/logica/notificari';
import { formatMinute, seturiFinalizate, volumSesiune } from '@/logica/sesiune';
import { plural } from '@/logica/statistici';
import {
  campGreutate,
  citesteGreutate,
  formatVolum,
  numeUnitate,
} from '@/logica/unitati';
import { culori, raze, spatii, text as T } from '@/tema';
import { Buton, Camp, Card, Chip, Incarcare } from '@/ui';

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

const NOTIFICARI: { cheie: keyof Preferinte['notificari']; eticheta: string }[] = [
  { cheie: 'reamintireAntrenament', eticheta: 'Reamintire antrenament' },
  { cheie: 'reamintirePauza', eticheta: 'Reamintire pauză între seturi' },
  { cheie: 'finalCronometru', eticheta: 'Final cronometru' },
  { cheie: 'actualizarePlan', eticheta: 'Actualizare plan' },
  { cheie: 'recordPersonal', eticheta: 'Record personal nou' },
  { cheie: 'recuperare', eticheta: 'Reamintire recuperare' },
];

export default function Profil() {
  const router = useRouter();
  const { date, gata, reincarca } = useDepozit((d) => ({
    profil: d.profil,
    preferinte: d.preferinte,
    sesiuni: d.sesiuni,
    recorduri: d.recorduri,
    favorite: d.favorite,
  }));
  useFocusEffect(useCallback(() => reincarca(), [reincarca]));
  const [mesaj, setMesaj] = useState('');
  // Textul brut cât timp câmpul e în editare, ca „82,5" să nu fie rescris de
  // valoarea convertită la fiecare tastă.
  const [greutateTastata, setGreutateTastata] = useState<string | null>(null);

  if (!gata || !date || !date.profil) return <Incarcare />;

  const p = date.profil;
  const pref = date.preferinte;
  const finalizate = date.sesiuni.filter((s) => s.finalizata);

  const modificaProfil = (schimbare: Partial<typeof p>) =>
    scrie((d) => ({ ...d, profil: d.profil ? { ...d.profil, ...schimbare } : d.profil })).then(
      () => reincarca(),
    );

  const modificaPref = (schimbare: Partial<Preferinte>) =>
    scrie((d) => ({ ...d, preferinte: { ...d.preferinte, ...schimbare } })).then(() =>
      reincarca(),
    );

  const comutaNotificare = async (cheie: keyof Preferinte['notificari']) => {
    const dupa = await scrie((d) => ({
      ...d,
      preferinte: {
        ...d.preferinte,
        notificari: { ...d.preferinte.notificari, [cheie]: !d.preferinte.notificari[cheie] },
      },
    }));
    reincarca();
    if (cheie === 'reamintireAntrenament' || cheie === 'recuperare') {
      await programeazaReamintiri(dupa.planuri.find((x) => x.activ) ?? null);
    }
  };

  const seteazaOra = async (ora: string) => {
    const dupa = await scrie((d) => ({
      ...d,
      preferinte: { ...d.preferinte, oraReamintire: ora },
    }));
    reincarca();
    await programeazaReamintiri(dupa.planuri.find((x) => x.activ) ?? null);
  };

  const comutaEchipament = (id: EchipamentId) =>
    modificaProfil({
      echipamente: p.echipamente.includes(id)
        ? p.echipamente.filter((x) => x !== id)
        : [...p.echipamente, id],
    });

  async function exporta() {
    const json = await exportaJSON();
    await Clipboard.setStringAsync(json);
    setMesaj('Datele au fost copiate în clipboard ca JSON.');
  }

  return (
    <ScrollView style={st.ecran} contentContainerStyle={st.continut}>
      <Card style={st.capac}>
        <View style={st.avatar}>
          <Text style={st.avatarText}>{p.nume.trim().charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={st.nume}>{p.nume}</Text>
        <Text style={st.sub}>
          {NUME_NIVEL[p.nivel]} · {NUME_OBIECTIV[p.obiectiv]}
        </Text>
        <View style={st.cifre}>
          <View style={st.cifra}>
            <Text style={st.cifraValoare}>{finalizate.length}</Text>
            <Text style={st.cifraEticheta}>antrenamente</Text>
          </View>
          <View style={st.separator} />
          <View style={st.cifra}>
            <Text style={st.cifraValoare}>
              {formatVolum(
                finalizate.reduce((t, s) => t + volumSesiune(s), 0),
                pref.unitati,
              )}
            </Text>
            <Text style={st.cifraEticheta}>volum total</Text>
          </View>
          <View style={st.separator} />
          <View style={st.cifra}>
            <Text style={st.cifraValoare}>{date.recorduri.length}</Text>
            <Text style={st.cifraEticheta}>recorduri</Text>
          </View>
        </View>
      </Card>

      <Card style={st.sectiune}>
        <Text style={st.sectiuneTitlu}>Date personale</Text>
        <Camp
          eticheta="Nume"
          value={p.nume}
          onChangeText={(t) => modificaProfil({ nume: t })}
        />
        <View style={st.rand}>
          <Camp
            eticheta="Vârstă"
            value={String(p.varsta)}
            onChangeText={(t) => modificaProfil({ varsta: Number(t) || 0 })}
            keyboardType="number-pad"
            sufix="ani"
            style={st.flex}
          />
          <Camp
            eticheta="Înălțime"
            value={String(p.inaltimeCm)}
            onChangeText={(t) => modificaProfil({ inaltimeCm: Number(t) || 0 })}
            keyboardType="number-pad"
            sufix="cm"
            style={st.flex}
          />
          <Camp
            eticheta="Greutate"
            value={greutateTastata ?? campGreutate(p.greutateKg ?? 0, pref.unitati)}
            placeholder="—"
            onChangeText={(t) => {
              setGreutateTastata(t);
              modificaProfil({ greutateKg: citesteGreutate(t, pref.unitati) });
            }}
            onBlur={() => setGreutateTastata(null)}
            keyboardType="decimal-pad"
            sufix={numeUnitate(pref.unitati)}
            style={st.flex}
          />
        </View>
      </Card>

      <Card style={st.sectiune}>
        <Text style={st.sectiuneTitlu}>Obiectiv</Text>
        <View style={st.chipuri}>
          {OBIECTIVE.map((o) => (
            <Chip
              key={o.id}
              titlu={o.nume}
              activ={p.obiectiv === o.id}
              onPress={() => modificaProfil({ obiectiv: o.id as Obiectiv })}
            />
          ))}
        </View>
        <Text style={st.sectiuneTitlu}>Nivel</Text>
        <View style={st.chipuri}>
          {NIVELURI.map((n) => (
            <Chip
              key={n.id}
              titlu={n.nume}
              activ={p.nivel === n.id}
              onPress={() => modificaProfil({ nivel: n.id as Nivel })}
            />
          ))}
        </View>
        <Text style={st.nota}>
          Modificările se aplică la următorul plan generat. Regenerează planul din tabul
          Plan ca să le vezi imediat.
        </Text>
      </Card>

      <Card style={st.sectiune}>
        <Text style={st.sectiuneTitlu}>Program săptămânal</Text>
        <Text style={st.eticheta}>Zile pe săptămână</Text>
        <View style={st.chipuri}>
          {[1, 2, 3, 4, 5, 6].map((z) => (
            <Chip
              key={z}
              titlu={`${z}`}
              activ={p.zilePeSaptamana === z}
              onPress={() => modificaProfil({ zilePeSaptamana: z })}
            />
          ))}
        </View>
        <Text style={st.eticheta}>Minute pe antrenament</Text>
        <View style={st.chipuri}>
          {[30, 45, 60, 75, 90, 120].map((m) => (
            <Chip
              key={m}
              titlu={`${m}`}
              activ={p.minutePeSesiune === m}
              onPress={() => modificaProfil({ minutePeSesiune: m })}
            />
          ))}
        </View>
      </Card>

      <Card style={st.sectiune}>
        <Text style={st.sectiuneTitlu}>Echipament disponibil</Text>
        <View style={st.chipuri}>
          {ECHIPAMENTE.map((e) => (
            <Chip
              key={e.id}
              titlu={e.nume}
              activ={p.echipamente.includes(e.id)}
              onPress={() => comutaEchipament(e.id)}
            />
          ))}
        </View>
      </Card>

      <Card style={st.sectiune}>
        <Text style={st.sectiuneTitlu}>Preferințe</Text>
        <View style={st.randComutator}>
          <Text style={st.comutatorEticheta}>Unități în livre (lbs)</Text>
          <Comutator
            pornit={pref.unitati === 'lbs'}
            onPress={() => modificaPref({ unitati: pref.unitati === 'kg' ? 'lbs' : 'kg' })}
          />
        </View>
        <View style={st.randComutator}>
          <Text style={st.comutatorEticheta}>Vibrație la final de pauză</Text>
          <Comutator
            pornit={pref.vibratieLaPauza}
            onPress={() => modificaPref({ vibratieLaPauza: !pref.vibratieLaPauza })}
          />
        </View>
        <Text style={st.eticheta}>Pauză implicită între seturi</Text>
        <View style={st.chipuri}>
          {[30, 45, 60, 75, 90, 120, 180].map((s) => (
            <Chip
              key={s}
              titlu={`${s}s`}
              activ={pref.pauzaImplicitaSec === s}
              onPress={() => modificaPref({ pauzaImplicitaSec: s })}
            />
          ))}
        </View>
      </Card>

      <Card style={st.sectiune}>
        <Text style={st.sectiuneTitlu}>Notificări</Text>
        {NOTIFICARI.map((n) => (
          <View key={n.cheie} style={st.randComutator}>
            <Text style={st.comutatorEticheta}>{n.eticheta}</Text>
            <Comutator
              pornit={pref.notificari[n.cheie]}
              onPress={() => void comutaNotificare(n.cheie)}
            />
          </View>
        ))}
        <Text style={st.eticheta}>ORA REAMINTIRII</Text>
        <View style={st.chipuri}>
          {['07:00', '09:00', '12:00', '17:00', '18:00', '20:00'].map((o) => (
            <Chip
              key={o}
              titlu={o}
              activ={pref.oraReamintire === o}
              onPress={() => void seteazaOra(o)}
            />
          ))}
        </View>

        <Text style={st.nota}>
          {Platform.OS === 'web'
            ? 'Notificările funcționează doar în aplicația instalată pe telefon, nu în browser.'
            : 'Reamintirea de antrenament se trimite doar în zilele de antrenament din planul activ.'}
        </Text>
      </Card>

      <Card style={st.sectiune}>
        <Text style={st.sectiuneTitlu}>Scurtături</Text>
        {(
          [
            { t: 'Istoric antrenamente', i: 'time-outline', r: '/istoric' },
            { t: 'Recorduri personale', i: 'trophy-outline', r: '/recorduri' },
            { t: 'Măsurători și poze', i: 'resize-outline', r: '/masuratori' },
            { t: 'Hartă musculară', i: 'body-outline', r: '/harta' },
            { t: 'Antrenor AI', i: 'sparkles-outline', r: '/antrenor' },
          ] as const
        ).map((a) => (
          <Pressable key={a.t} onPress={() => router.push(a.r as never)} style={st.linkRand}>
            <Ionicons name={a.i} size={18} color={culori.textSecundar} />
            <Text style={st.linkText}>{a.t}</Text>
            <Ionicons name="chevron-forward" size={16} color={culori.textTertiar} />
          </Pressable>
        ))}
      </Card>

      <Card style={st.sectiune}>
        <Text style={st.sectiuneTitlu}>Datele tale</Text>
        <Text style={st.nota}>
          Totul este stocat local pe telefon. Nu se trimite nimic pe niciun server și nu
          există cont. Exportul copiază un fișier JSON cu tot ce ai înregistrat.
        </Text>
        {mesaj ? <Text style={st.mesaj}>{mesaj}</Text> : null}
        <Buton
          titlu="Exportă datele (JSON)"
          icona="download-outline"
          varianta="secundar"
          onPress={exporta}
        />
        <Buton
          titlu="Șterge tot și o iau de la capăt"
          icona="trash-outline"
          varianta="pericol"
          onPress={() =>
            confirma(
              'Ștergi toate datele?',
              'Profilul, planurile, antrenamentele și recordurile se pierd definitiv.',
              async () => {
                await anuleazaTot();
                await resetTot();
                router.replace('/onboarding');
              },
            )
          }
        />
      </Card>

      <Text style={st.versiune}>
        FORȚĂ · {plural(finalizate.length, 'antrenament', 'antrenamente')} ·{' '}
        {formatMinute(finalizate.reduce((t, s) => t + s.durataSec, 0))} la sală ·{' '}
        {plural(finalizate.reduce((t, s) => t + seturiFinalizate(s), 0), 'serie', 'serii')}
      </Text>
    </ScrollView>
  );
}

function Comutator({ pornit, onPress }: { pornit: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[st.comutator, pornit && st.comutatorPornit]}>
      <View style={[st.bila, pornit && st.bilaPornit]} />
    </Pressable>
  );
}

const st = StyleSheet.create({
  ecran: { backgroundColor: culori.fundal, flex: 1 },
  continut: { gap: spatii.m, padding: spatii.l, paddingBottom: spatii.xxl },
  flex: { flex: 1 },

  capac: { alignItems: 'center', gap: 4 },
  avatar: {
    alignItems: 'center',
    backgroundColor: culori.accentStins,
    borderRadius: raze.pastila,
    height: 64,
    justifyContent: 'center',
    marginBottom: spatii.s,
    width: 64,
  },
  avatarText: { color: culori.accent, fontSize: 26, fontWeight: '900' },
  nume: { ...T.titlu },
  sub: { color: culori.textSecundar, fontSize: 13 },
  cifre: { flexDirection: 'row', marginTop: spatii.l, width: '100%' },
  cifra: { alignItems: 'center', flex: 1, gap: 3 },
  cifraValoare: { color: culori.text, fontSize: 15.5, fontWeight: '800' },
  cifraEticheta: { color: culori.textTertiar, fontSize: 10.5, fontWeight: '600' },
  separator: { backgroundColor: culori.margine, width: 1 },

  sectiune: { gap: spatii.s },
  sectiuneTitlu: { ...T.sectiune },
  rand: { flexDirection: 'row', gap: spatii.s },
  chipuri: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  eticheta: {
    color: culori.textTertiar,
    fontSize: 11,
    fontWeight: '700',
    marginTop: spatii.xs,
  },
  nota: { color: culori.textTertiar, fontSize: 12, lineHeight: 17 },
  mesaj: { color: culori.accent, fontSize: 12.5, fontWeight: '700' },

  randComutator: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  comutatorEticheta: { color: culori.textSecundar, flex: 1, fontSize: 13.5 },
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

  linkRand: {
    alignItems: 'center',
    borderTopColor: culori.margine,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: spatii.m,
    paddingVertical: spatii.m,
  },
  linkText: { color: culori.text, flex: 1, fontSize: 14, fontWeight: '600' },

  versiune: {
    color: culori.textTertiar,
    fontSize: 11.5,
    lineHeight: 17,
    textAlign: 'center',
  },
});
