import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { C, R } from '@/constants/culori';
import { dupaId, urlPoza } from '@/data/exercitii';
import { ECHIPAMENT, EFORT, MECANICA, MUSCHI, NIVEL, ro } from '@/data/taxonomy';
import { adaugaSet, record, SetAntrenament, seturiPentru, aziISO } from '@/lib/jurnal';

export default function Detaliu() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const exercitiu = id ? dupaId(id) : undefined;

  const [istoric, setIstoric] = useState<SetAntrenament[] | null>(null);
  const [greutate, setGreutate] = useState('');
  const [repetari, setRepetari] = useState('');

  const reincarca = useCallback(async () => {
    if (!id) return;
    setIstoric(await seturiPentru(id));
  }, [id]);

  useEffect(() => {
    reincarca();
  }, [reincarca]);

  if (!exercitiu) {
    return (
      <View style={stil.ecranGol}>
        <Text style={stil.text}>Exercițiul nu a fost găsit.</Text>
      </View>
    );
  }

  const salveaza = async () => {
    const g = parseFloat(greutate.replace(',', '.'));
    const r = parseInt(repetari, 10);
    if (!Number.isFinite(g) || !Number.isFinite(r) || r <= 0) return;
    await adaugaSet({ exercitiuId: exercitiu.id, nume: exercitiu.nume, greutate: g, repetari: r });
    setRepetari('');
    reincarca();
  };

  const azi = (istoric ?? []).filter((s) => s.data === aziISO());
  const pr = record(istoric ?? []);

  return (
    <ScrollView style={stil.ecran} contentContainerStyle={stil.continut}>
      <Stack.Screen options={{ title: '' }} />

      <View style={stil.poze}>
        {exercitiu.poze.map((p) => (
          <Image
            key={p}
            source={urlPoza(p)}
            style={stil.poza}
            contentFit="cover"
            transition={150}
            cachePolicy="disk"
          />
        ))}
      </View>

      <Text style={stil.titlu}>{exercitiu.nume}</Text>

      <View style={stil.etichete}>
        {exercitiu.muschiPrimari.map((m) => (
          <Text key={m} style={[stil.eticheta, stil.etichetaAccent]}>
            {ro(MUSCHI, m)}
          </Text>
        ))}
        <Text style={stil.eticheta}>{ro(ECHIPAMENT, exercitiu.echipament)}</Text>
        <Text style={stil.eticheta}>{ro(NIVEL, exercitiu.nivel)}</Text>
        {exercitiu.mecanica && (
          <Text style={stil.eticheta}>{ro(MECANICA, exercitiu.mecanica)}</Text>
        )}
        {exercitiu.efort && <Text style={stil.eticheta}>{ro(EFORT, exercitiu.efort)}</Text>}
      </View>

      {exercitiu.muschiSecundari.length > 0 && (
        <Text style={stil.secundari}>
          Mușchi secundari: {exercitiu.muschiSecundari.map((m) => ro(MUSCHI, m)).join(', ')}
        </Text>
      )}

      <View style={stil.sectiune}>
        <Text style={stil.sectiuneTitlu}>Notează un set</Text>
        <View style={stil.formular}>
          <View style={stil.camp}>
            <Text style={stil.campEticheta}>Greutate (kg)</Text>
            <TextInput
              value={greutate}
              onChangeText={setGreutate}
              keyboardType="decimal-pad"
              placeholder="0"
              placeholderTextColor={C.textSecundar}
              style={stil.input}
            />
          </View>
          <View style={stil.camp}>
            <Text style={stil.campEticheta}>Repetări</Text>
            <TextInput
              value={repetari}
              onChangeText={setRepetari}
              keyboardType="number-pad"
              placeholder="0"
              placeholderTextColor={C.textSecundar}
              style={stil.input}
            />
          </View>
          <Pressable
            onPress={salveaza}
            style={({ pressed }) => [stil.buton, pressed && stil.butonApasat]}>
            <Text style={stil.butonText}>Adaugă</Text>
          </Pressable>
        </View>

        {istoric === null ? (
          <ActivityIndicator color={C.accent} style={stil.spinner} />
        ) : (
          <>
            {pr > 0 && (
              <Text style={stil.pr}>
                Record personal: <Text style={stil.prValoare}>{pr} kg</Text>
              </Text>
            )}
            {azi.length > 0 && (
              <View style={stil.seturiAzi}>
                <Text style={stil.campEticheta}>Astăzi</Text>
                {azi.map((s, i) => (
                  <Text key={s.id} style={stil.setRand}>
                    Set {i + 1} — {s.greutate} kg × {s.repetari}
                  </Text>
                ))}
              </View>
            )}
          </>
        )}
      </View>

      <View style={stil.sectiune}>
        <Text style={stil.sectiuneTitlu}>Execuție</Text>
        {exercitiu.pasi.map((pas, i) => (
          <View key={i} style={stil.pas}>
            <Text style={stil.pasNumar}>{i + 1}</Text>
            <Text style={stil.pasText}>{pas}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const stil = StyleSheet.create({
  ecran: { backgroundColor: C.fundal, flex: 1 },
  ecranGol: { alignItems: 'center', backgroundColor: C.fundal, flex: 1, justifyContent: 'center' },
  continut: { padding: 16, paddingBottom: 48 },
  text: { color: C.text },
  poze: { flexDirection: 'row', gap: 8 },
  poza: {
    backgroundColor: C.card,
    borderRadius: R.mediu,
    flex: 1,
    height: 170,
  },
  titlu: { color: C.text, fontSize: 22, fontWeight: '800', marginTop: 16 },
  etichete: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  eticheta: {
    backgroundColor: C.card,
    borderRadius: 7,
    color: C.textSecundar,
    fontSize: 11.5,
    overflow: 'hidden',
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  etichetaAccent: { backgroundColor: C.accentSters, color: C.accent },
  secundari: { color: C.textSecundar, fontSize: 12.5, marginTop: 10 },
  sectiune: {
    backgroundColor: C.card,
    borderColor: C.margine,
    borderRadius: R.mare,
    borderWidth: 1,
    marginTop: 18,
    padding: 14,
  },
  sectiuneTitlu: { color: C.text, fontSize: 15, fontWeight: '700', marginBottom: 12 },
  formular: { alignItems: 'flex-end', flexDirection: 'row', gap: 10 },
  camp: { flex: 1, gap: 5 },
  campEticheta: { color: C.textSecundar, fontSize: 11.5, fontWeight: '600' },
  input: {
    backgroundColor: C.fundal,
    borderColor: C.margine,
    borderRadius: R.mic,
    borderWidth: 1,
    color: C.text,
    fontSize: 16,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  buton: {
    backgroundColor: C.accent,
    borderRadius: R.mic,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  butonApasat: { opacity: 0.75 },
  butonText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  spinner: { marginTop: 14 },
  pr: { color: C.textSecundar, fontSize: 13, marginTop: 14 },
  prValoare: { color: C.verde, fontWeight: '800' },
  seturiAzi: { gap: 4, marginTop: 12 },
  setRand: { color: C.text, fontSize: 13.5 },
  pas: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  pasNumar: {
    backgroundColor: C.accentSters,
    borderRadius: 999,
    color: C.accent,
    fontSize: 11,
    fontWeight: '800',
    height: 20,
    lineHeight: 20,
    overflow: 'hidden',
    textAlign: 'center',
    width: 20,
  },
  pasText: { color: C.textSecundar, flex: 1, fontSize: 13.5, lineHeight: 20 },
});
