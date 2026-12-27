import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { C, R } from '@/constants/culori';
import { grupatPeZi, SetAntrenament, toateSeturile, volum } from '@/lib/jurnal';

const ultimeleZile = (n: number) => {
  const zile: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    zile.push(d.toISOString().slice(0, 10));
  }
  return zile;
};

export default function Progres() {
  const [seturi, setSeturi] = useState<SetAntrenament[]>([]);

  const reincarca = useCallback(async () => setSeturi(await toateSeturile()), []);

  useFocusEffect(
    useCallback(() => {
      reincarca();
    }, [reincarca]),
  );

  const { antrenamente, volumTotal, saptamana, maxBara, recorduri } = useMemo(() => {
    const peZi = grupatPeZi(seturi);
    const ultimele7 = ultimeleZile(7).map((zi) => ({
      zi,
      volum: volum(seturi.filter((s) => s.data === zi)),
    }));

    const perExercitiu = new Map<string, number>();
    for (const s of seturi) {
      const curent = perExercitiu.get(s.nume) ?? 0;
      if (s.greutate > curent) perExercitiu.set(s.nume, s.greutate);
    }

    return {
      antrenamente: peZi.length,
      volumTotal: volum(seturi),
      saptamana: ultimele7,
      maxBara: Math.max(1, ...ultimele7.map((z) => z.volum)),
      recorduri: [...perExercitiu.entries()].sort((a, b) => b[1] - a[1]),
    };
  }, [seturi]);

  if (seturi.length === 0) {
    return (
      <View style={stil.gol}>
        <Text style={stil.golTitlu}>Niciun progres încă</Text>
        <Text style={stil.golText}>
          Notează câteva seturi și aici apar volumul, antrenamentele și recordurile tale.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={stil.ecran} contentContainerStyle={stil.continut}>
      <View style={stil.cifre}>
        <View style={stil.cifra}>
          <Text style={stil.cifraValoare}>{antrenamente}</Text>
          <Text style={stil.cifraEticheta}>
            {antrenamente === 1 ? 'antrenament' : 'antrenamente'}
          </Text>
        </View>
        <View style={stil.cifra}>
          <Text style={stil.cifraValoare}>{seturi.length}</Text>
          <Text style={stil.cifraEticheta}>{seturi.length === 1 ? 'set' : 'seturi'}</Text>
        </View>
        <View style={stil.cifra}>
          <Text style={stil.cifraValoare}>
            {volumTotal >= 10000
              ? `${(volumTotal / 1000).toFixed(1)}t`
              : `${Math.round(volumTotal)}kg`}
          </Text>
          <Text style={stil.cifraEticheta}>volum total</Text>
        </View>
      </View>

      <View style={stil.sectiune}>
        <Text style={stil.sectiuneTitlu}>Ultimele 7 zile</Text>
        <View style={stil.grafic}>
          {saptamana.map(({ zi, volum: v }) => (
            <View key={zi} style={stil.coloana}>
              <View style={stil.baraCutie}>
                <View
                  style={[
                    stil.bara,
                    { height: `${Math.max(v > 0 ? 6 : 0, (v / maxBara) * 100)}%` },
                  ]}
                />
              </View>
              <Text style={stil.ziEticheta}>{zi.slice(8)}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={stil.sectiune}>
        <Text style={stil.sectiuneTitlu}>Recorduri personale</Text>
        {recorduri.map(([nume, kg]) => (
          <View key={nume} style={stil.recordRand}>
            <Text style={stil.recordNume} numberOfLines={1}>
              {nume}
            </Text>
            <Text style={stil.recordKg}>{kg} kg</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const stil = StyleSheet.create({
  ecran: { backgroundColor: C.fundal, flex: 1 },
  continut: { padding: 16, paddingBottom: 32 },
  gol: {
    alignItems: 'center',
    backgroundColor: C.fundal,
    flex: 1,
    gap: 8,
    justifyContent: 'center',
    padding: 32,
  },
  golTitlu: { color: C.text, fontSize: 17, fontWeight: '700' },
  golText: { color: C.textSecundar, fontSize: 13.5, lineHeight: 20, textAlign: 'center' },
  cifre: { flexDirection: 'row', gap: 10 },
  cifra: {
    alignItems: 'center',
    backgroundColor: C.card,
    borderColor: C.margine,
    borderRadius: R.mediu,
    borderWidth: 1,
    flex: 1,
    paddingVertical: 14,
  },
  cifraValoare: { color: C.accent, fontSize: 22, fontWeight: '800' },
  cifraEticheta: { color: C.textSecundar, fontSize: 11, marginTop: 2 },
  sectiune: {
    backgroundColor: C.card,
    borderColor: C.margine,
    borderRadius: R.mare,
    borderWidth: 1,
    marginTop: 14,
    padding: 14,
  },
  sectiuneTitlu: { color: C.text, fontSize: 15, fontWeight: '700', marginBottom: 14 },
  grafic: { alignItems: 'flex-end', flexDirection: 'row', gap: 8, height: 120 },
  coloana: { alignItems: 'center', flex: 1, gap: 6, height: '100%' },
  baraCutie: { flex: 1, justifyContent: 'flex-end', width: '100%' },
  bara: { backgroundColor: C.accent, borderRadius: 5, width: '100%' },
  ziEticheta: { color: C.textSecundar, fontSize: 10 },
  recordRand: {
    alignItems: 'center',
    borderTopColor: C.margine,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    paddingVertical: 9,
  },
  recordNume: { color: C.text, flex: 1, fontSize: 13.5 },
  recordKg: { color: C.verde, fontSize: 13.5, fontWeight: '800' },
});
