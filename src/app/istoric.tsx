import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { useDepozit } from '@/date/depozit';
import { LUNI } from '@/date/taxonomie';
import { Sesiune } from '@/date/tipuri';
import {
  formatMinute,
  repetariTotale,
  seturiFinalizate,
  volumSesiune,
} from '@/logica/sesiune';
import { plural } from '@/logica/statistici';
import { formatVolum, useUnitati } from '@/logica/unitati';
import { culori, raze, spatii, text } from '@/tema';
import { Gol, Incarcare, Segmentat } from '@/ui';

type Grup = { luna: string; sesiuni: Sesiune[] };

type Sortare = 'recente' | 'volum';

export default function Istoric() {
  const router = useRouter();
  const { date, gata } = useDepozit((d) => d.sesiuni);
  const [sortare, setSortare] = useState<Sortare>('recente');
  const unitati = useUnitati();

  const finalizate = useMemo(
    () => (date ?? []).filter((s) => s.finalizata),
    [date],
  );

  const grupuri = useMemo<Grup[]>(() => {
    const lista = [...finalizate];
    if (sortare === 'volum') lista.sort((a, b) => volumSesiune(b) - volumSesiune(a));
    else lista.sort((a, b) => b.data.localeCompare(a.data));

    if (sortare === 'volum') {
      return [{ luna: 'Cele mai intense antrenamente', sesiuni: lista }];
    }

    const harta = new Map<string, Sesiune[]>();
    for (const s of lista) {
      const [an, luna] = s.data.split('-');
      const cheie = `${LUNI[Number(luna) - 1]} ${an}`;
      const grup = harta.get(cheie);
      if (grup) grup.push(s);
      else harta.set(cheie, [s]);
    }
    return [...harta.entries()].map(([luna, sesiuni]) => ({ luna, sesiuni }));
  }, [finalizate, sortare]);

  if (!gata) return <Incarcare mesaj="Se încarcă istoricul…" />;

  if (finalizate.length === 0) {
    return (
      <View style={st.ecran}>
        <Gol
          icona="time-outline"
          titlu="Niciun antrenament încă"
          mesaj="Istoricul se completează automat după primul antrenament finalizat."
          actiune={{ titlu: 'Începe un antrenament', onPress: () => router.replace('/') }}
        />
      </View>
    );
  }

  const totalVolum = finalizate.reduce((t, s) => t + volumSesiune(s), 0);
  const totalSec = finalizate.reduce((t, s) => t + s.durataSec, 0);

  return (
    <FlatList
      style={st.ecran}
      contentContainerStyle={st.continut}
      data={grupuri}
      keyExtractor={(g) => g.luna}
      ListHeaderComponent={
        <View style={st.antet}>
          <View style={st.sumar}>
            <Statistica eticheta="Antrenamente" valoare={`${finalizate.length}`} />
            <View style={st.separator} />
            <Statistica eticheta="Volum total" valoare={formatVolum(totalVolum, unitati)} />
            <View style={st.separator} />
            <Statistica eticheta="Timp la sală" valoare={formatMinute(totalSec)} />
          </View>
          <Segmentat<Sortare>
            optiuni={[
              { valoare: 'recente', eticheta: 'Cronologic' },
              { valoare: 'volum', eticheta: 'După volum' },
            ]}
            valoare={sortare}
            onSchimba={setSortare}
          />
        </View>
      }
      renderItem={({ item }) => (
        <View style={st.grup}>
          <Text style={st.luna}>{item.luna}</Text>
          {item.sesiuni.map((s) => (
            <Rand key={s.id} sesiune={s} onPress={() => router.push({ pathname: '/rezumat/[id]', params: { id: s.id } })} />
          ))}
        </View>
      )}
    />
  );
}

function Statistica({ eticheta, valoare }: { eticheta: string; valoare: string }) {
  return (
    <View style={st.statistica}>
      <Text style={st.statValoare}>{valoare}</Text>
      <Text style={st.statEticheta}>{eticheta}</Text>
    </View>
  );
}

function Rand({ sesiune, onPress }: { sesiune: Sesiune; onPress: () => void }) {
  const unitati = useUnitati();
  const [, luna, zi] = sesiune.data.split('-');
  const exercitii = sesiune.exercitii.length;

  return (
    <Pressable style={st.rand} onPress={onPress}>
      <View style={st.data}>
        <Text style={st.dataZi}>{zi}</Text>
        <Text style={st.dataLuna}>{LUNI[Number(luna) - 1]?.slice(0, 3).toLowerCase()}</Text>
      </View>

      <View style={st.mijloc}>
        <Text style={st.nume} numberOfLines={1}>
          {sesiune.nume}
        </Text>
        <Text style={st.detaliu}>
          {plural(exercitii, 'exercițiu', 'exerciții')} ·{' '}
          {plural(seturiFinalizate(sesiune), 'set', 'seturi')} · {repetariTotale(sesiune)} rep
        </Text>
        <Text style={st.detaliuAccent}>
          {formatVolum(volumSesiune(sesiune), unitati)} · {formatMinute(sesiune.durataSec)}
          {sesiune.dificultate ? ` · dificultate ${sesiune.dificultate}/5` : ''}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={18} color={culori.textTertiar} />
    </Pressable>
  );
}

const st = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: culori.fundal },
  continut: { padding: spatii.l, paddingBottom: spatii.xxl * 2, gap: spatii.l },
  antet: { gap: spatii.m },

  sumar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: culori.card,
    borderRadius: raze.mare,
    padding: spatii.l,
  },
  statistica: { flex: 1, alignItems: 'center', gap: 2 },
  statValoare: { ...text.corpTare, fontSize: 17 },
  statEticheta: { ...text.eticheta, textAlign: 'center' },
  separator: { width: 1, height: 28, backgroundColor: culori.margine },

  grup: { gap: spatii.s },
  luna: { ...text.eticheta, textTransform: 'uppercase', marginLeft: spatii.xs },

  rand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spatii.m,
    backgroundColor: culori.card,
    borderRadius: raze.mediu,
    padding: spatii.m,
  },
  data: {
    width: 46,
    height: 46,
    borderRadius: raze.mic,
    backgroundColor: culori.cardRidicat,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dataZi: { ...text.corpTare, fontSize: 18 },
  dataLuna: { ...text.eticheta, fontSize: 10 },

  mijloc: { flex: 1, gap: 2 },
  nume: { ...text.corpTare },
  detaliu: { ...text.mic, fontSize: 12 },
  detaliuAccent: { ...text.mic, fontSize: 12, color: culori.accent, fontWeight: '700' },
});
