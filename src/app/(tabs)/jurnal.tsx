import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { C, R } from '@/constants/culori';
import { grupatPeZi, SetAntrenament, stergeSet, toateSeturile, volum } from '@/lib/jurnal';

const ZILE = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'];
const LUNI = [
  'ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie',
  'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie',
];

const dataLizibila = (iso: string) => {
  const d = new Date(`${iso}T00:00:00`);
  return `${ZILE[d.getDay()]}, ${d.getDate()} ${LUNI[d.getMonth()]}`;
};

export default function Jurnal() {
  const [seturi, setSeturi] = useState<SetAntrenament[]>([]);

  const reincarca = useCallback(async () => setSeturi(await toateSeturile()), []);

  useFocusEffect(
    useCallback(() => {
      reincarca();
    }, [reincarca]),
  );

  const sterge = async (id: string) => {
    await stergeSet(id);
    reincarca();
  };

  const zile = grupatPeZi(seturi);

  if (zile.length === 0) {
    return (
      <View style={stil.gol}>
        <Text style={stil.golTitlu}>Jurnalul e gol</Text>
        <Text style={stil.golText}>
          Deschide un exercițiu din fila Exerciții și notează primul set.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={stil.ecran} contentContainerStyle={stil.continut}>
      {zile.map(([data, seturiZi]) => {
        const exercitii = [...new Set(seturiZi.map((s) => s.nume))];
        return (
          <View key={data} style={stil.zi}>
            <View style={stil.ziCap}>
              <Text style={stil.ziData}>{dataLizibila(data)}</Text>
              <Text style={stil.ziRezumat}>
                {seturiZi.length} {seturiZi.length === 1 ? 'set' : 'seturi'} ·{' '}
                {Math.round(volum(seturiZi))} kg volum
              </Text>
            </View>

            {exercitii.map((nume) => (
              <View key={nume} style={stil.bloc}>
                <Text style={stil.blocTitlu}>{nume}</Text>
                {seturiZi
                  .filter((s) => s.nume === nume)
                  .map((s, i) => (
                    <View key={s.id} style={stil.set}>
                      <Text style={stil.setText}>
                        <Text style={stil.setNumar}>Set {i + 1}</Text>  {s.greutate} kg × {s.repetari}
                      </Text>
                      <Pressable onPress={() => sterge(s.id)} hitSlop={10}>
                        <Text style={stil.sterge}>Șterge</Text>
                      </Pressable>
                    </View>
                  ))}
              </View>
            ))}
          </View>
        );
      })}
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
  zi: { marginBottom: 22 },
  ziCap: { marginBottom: 10 },
  ziData: { color: C.text, fontSize: 16, fontWeight: '800', textTransform: 'capitalize' },
  ziRezumat: { color: C.textSecundar, fontSize: 12, marginTop: 2 },
  bloc: {
    backgroundColor: C.card,
    borderColor: C.margine,
    borderRadius: R.mediu,
    borderWidth: 1,
    marginBottom: 8,
    padding: 12,
  },
  blocTitlu: { color: C.text, fontSize: 14, fontWeight: '700', marginBottom: 8 },
  set: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  setText: { color: C.text, fontSize: 13.5 },
  setNumar: { color: C.textSecundar },
  sterge: { color: C.textSecundar, fontSize: 12 },
});
