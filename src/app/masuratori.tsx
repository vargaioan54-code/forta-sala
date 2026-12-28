import { Ionicons } from '@expo/vector-icons';
import { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { aziISO, idNou, scrie, useDepozit } from '@/date/depozit';
import { dataScurta } from '@/date/taxonomie';
import { Masuratoare } from '@/date/tipuri';
import { formatZecimal } from '@/logica/statistici';
import { dinKg, inKg, numeUnitate, useUnitati } from '@/logica/unitati';
import { culori, raze, spatii, text } from '@/tema';
import { BaraProgres, Buton, Camp, Card, Gol, Incarcare, TitluSectiune } from '@/ui';
import { GraficLinie } from '@/ui/grafice';

type CampMasura = {
  cheie: keyof Omit<Masuratoare, 'id' | 'data'>;
  eticheta: string;
  sufix: string;
};

const CAMPURI: CampMasura[] = [
  { cheie: 'greutateKg', eticheta: 'Greutate corporală', sufix: 'kg' },
  { cheie: 'piept', eticheta: 'Piept', sufix: 'cm' },
  { cheie: 'talie', eticheta: 'Talie', sufix: 'cm' },
  { cheie: 'solduri', eticheta: 'Șolduri', sufix: 'cm' },
  { cheie: 'bratStang', eticheta: 'Braț stâng', sufix: 'cm' },
  { cheie: 'bratDrept', eticheta: 'Braț drept', sufix: 'cm' },
  { cheie: 'coapsa', eticheta: 'Coapsă', sufix: 'cm' },
  { cheie: 'gamba', eticheta: 'Gambă', sufix: 'cm' },
];

/** Doar greutatea corporală depinde de unitate; circumferințele rămân în cm. */
const esteGreutate = (c: CampMasura) => c.cheie === 'greutateKg';

function confirma(titlu: string, mesaj: string, onDa: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(`${titlu}\n\n${mesaj}`)) onDa();
    return;
  }
  Alert.alert(titlu, mesaj, [
    { text: 'Anulează', style: 'cancel' },
    { text: 'Șterge', style: 'destructive', onPress: onDa },
  ]);
}

export default function Masuratori() {
  const { date, gata, reincarca } = useDepozit((d) => d.masuratori);
  const [formular, setFormular] = useState(false);
  const [selectat, setSelectat] = useState<CampMasura['cheie']>('greutateKg');
  const unitati = useUnitati();

  const sufixul = (c: CampMasura) => (esteGreutate(c) ? numeUnitate(unitati) : c.sufix);
  const valoarea = (c: CampMasura, v: number) => (esteGreutate(c) ? dinKg(v, unitati) : v);

  const lista = useMemo(
    () => [...(date ?? [])].sort((a, b) => b.data.localeCompare(a.data)),
    [date],
  );

  const puncte = useMemo(
    () =>
      [...lista]
        .reverse()
        .filter((m) => m[selectat] !== null)
        .map((m) => ({ data: m.data, valoare: m[selectat] as number })),
    [lista, selectat],
  );

  const sterge = useCallback(
    (id: string) => {
      confirma('Șterge măsurătoarea', 'Datele acestei zile se pierd definitiv.', () => {
        void scrie((d) => ({ ...d, masuratori: d.masuratori.filter((m) => m.id !== id) })).then(
          reincarca,
        );
      });
    },
    [reincarca],
  );

  if (!gata) return <Incarcare mesaj="Se încarcă măsurătorile…" />;

  const ultima = lista[0];
  const penultima = lista[1];
  const campSelectat = CAMPURI.find((c) => c.cheie === selectat)!;

  return (
    <>
      <ScrollView style={st.ecran} contentContainerStyle={st.continut}>
        {lista.length === 0 ? (
          <Gol
            icona="body-outline"
            titlu="Nicio măsurătoare"
            mesaj="Măsurătorile sunt complet opționale. Dacă vrei să urmărești evoluția corpului, notează-le o dată la 2–4 săptămâni, dimineața, în aceleași condiții."
            actiune={{ titlu: 'Adaugă prima măsurătoare', onPress: () => setFormular(true) }}
          />
        ) : (
          <>
            <Card style={st.cardUltima}>
              <Text style={text.eticheta}>ULTIMA MĂSURĂTOARE</Text>
              <Text style={st.dataUltima}>{dataScurta(ultima.data)}</Text>
              <View style={st.grila}>
                {CAMPURI.filter((c) => ultima[c.cheie] !== null).map((c) => {
                  const acum = ultima[c.cheie] as number;
                  const inainte = penultima?.[c.cheie] ?? null;
                  const dif = inainte !== null ? acum - inainte : null;
                  return (
                    <View key={c.cheie} style={st.celula}>
                      <Text style={st.celulaEticheta}>{c.eticheta}</Text>
                      <Text style={st.celulaValoare}>
                        {formatZecimal(valoarea(c, acum))}
                        <Text style={st.celulaSufix}> {sufixul(c)}</Text>
                      </Text>
                      {dif !== null && dif !== 0 && (
                        <Text
                          style={[
                            st.celulaDif,
                            { color: dif > 0 ? culori.accent : culori.textSecundar },
                          ]}
                        >
                          {dif > 0 ? '+' : ''}
                          {formatZecimal(valoarea(c, dif))} {sufixul(c)}
                        </Text>
                      )}
                    </View>
                  );
                })}
              </View>
            </Card>

            <View style={st.sectiune}>
              <TitluSectiune titlu="Evoluție" />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={st.chipuri}
              >
                {CAMPURI.filter((c) => lista.some((m) => m[c.cheie] !== null)).map((c) => (
                  <Pressable
                    key={c.cheie}
                    style={[st.chip, selectat === c.cheie && st.chipActiv]}
                    onPress={() => setSelectat(c.cheie)}
                  >
                    <Text style={[st.chipText, selectat === c.cheie && st.chipTextActiv]}>
                      {c.eticheta}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
              <Card>
                <GraficLinie
                  puncte={puncte}
                  formateaza={(v) =>
                    `${formatZecimal(valoarea(campSelectat, v))} ${sufixul(campSelectat)}`
                  }
                />
              </Card>
            </View>

            <View style={st.sectiune}>
              <TitluSectiune titlu={`Istoric · ${lista.length}`} />
              {lista.map((m) => (
                <Card key={m.id} style={st.randIstoric}>
                  <View style={st.randSus}>
                    <Text style={st.randData}>{dataScurta(m.data)}</Text>
                    <Pressable onPress={() => sterge(m.id)} hitSlop={10}>
                      <Ionicons name="trash-outline" size={17} color={culori.textTertiar} />
                    </Pressable>
                  </View>
                  <Text style={st.randValori}>
                    {CAMPURI.filter((c) => m[c.cheie] !== null)
                      .map(
                        (c) =>
                          `${c.eticheta} ${formatZecimal(valoarea(c, m[c.cheie] as number))} ${sufixul(c)}`,
                      )
                      .join(' · ')}
                  </Text>
                </Card>
              ))}
            </View>
          </>
        )}

        {lista.length > 0 && (
          <Buton
            titlu="Adaugă măsurătoare"
            icona="add-circle-outline"
            onPress={() => setFormular(true)}
          />
        )}

        <Text style={st.nota}>
          Măsurătorile sunt stocate doar pe acest telefon și nu părăsesc dispozitivul.
          Numerele sunt un reper, nu o evaluare — progresul real se vede pe termen lung.
        </Text>
      </ScrollView>

      <Modal visible={formular} animationType="slide" onRequestClose={() => setFormular(false)}>
        <Formular
          onInchide={() => setFormular(false)}
          onSalvat={() => {
            setFormular(false);
            reincarca();
          }}
        />
      </Modal>
    </>
  );
}

function Formular({ onInchide, onSalvat }: { onInchide: () => void; onSalvat: () => void }) {
  const [valori, setValori] = useState<Record<string, string>>({});
  const [salvez, setSalvez] = useState(false);
  const unitati = useUnitati();

  const completate = CAMPURI.filter((c) => (valori[c.cheie] ?? '').trim() !== '').length;

  const salveaza = async () => {
    setSalvez(true);
    const numar = (cheie: string) => {
      const brut = (valori[cheie] ?? '').replace(',', '.').trim();
      if (brut === '') return null;
      const n = Number(brut);
      return Number.isFinite(n) && n > 0 ? Math.round(n * 10) / 10 : null;
    };

    const noua: Masuratoare = {
      id: idNou(),
      data: aziISO(),
      greutateKg: (() => {
        const v = numar('greutateKg');
        return v === null ? null : Math.round(inKg(v, unitati) * 10) / 10;
      })(),
      piept: numar('piept'),
      talie: numar('talie'),
      solduri: numar('solduri'),
      bratStang: numar('bratStang'),
      bratDrept: numar('bratDrept'),
      coapsa: numar('coapsa'),
      gamba: numar('gamba'),
    };

    await scrie((d) => ({
      ...d,
      masuratori: [...d.masuratori.filter((m) => m.data !== noua.data), noua],
    }));
    onSalvat();
  };

  return (
    <View style={st.modal}>
      <View style={st.modalAntet}>
        <Pressable onPress={onInchide} hitSlop={12}>
          <Ionicons name="close" size={24} color={culori.text} />
        </Pressable>
        <Text style={st.modalTitlu}>Măsurători noi</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={st.modalProgres}>
        <BaraProgres valoare={completate / CAMPURI.length} inaltime={4} />
        <Text style={st.modalHint}>
          Completează doar ce te interesează. {dataScurta(aziISO())}
        </Text>
      </View>

      <ScrollView contentContainerStyle={st.modalContinut} keyboardShouldPersistTaps="handled">
        {CAMPURI.map((c) => (
          <Camp
            key={c.cheie}
            eticheta={c.eticheta}
            sufix={esteGreutate(c) ? numeUnitate(unitati) : c.sufix}
            keyboardType="decimal-pad"
            placeholder="—"
            placeholderTextColor={culori.textTertiar}
            value={valori[c.cheie] ?? ''}
            onChangeText={(v) => setValori((p) => ({ ...p, [c.cheie]: v }))}
          />
        ))}
      </ScrollView>

      <View style={st.modalJos}>
        <Buton
          titlu={completate === 0 ? 'Completează cel puțin un câmp' : 'Salvează'}
          onPress={salveaza}
          dezactivat={completate === 0 || salvez}
        />
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: culori.fundal },
  continut: { padding: spatii.l, paddingBottom: spatii.xxl * 2, gap: spatii.l },

  cardUltima: { gap: spatii.xs },
  dataUltima: { ...text.sectiune, marginBottom: spatii.s },
  grila: { flexDirection: 'row', flexWrap: 'wrap', gap: spatii.m },
  celula: {
    minWidth: 92,
    flexGrow: 1,
    backgroundColor: culori.cardRidicat,
    borderRadius: raze.mic,
    padding: spatii.m,
    gap: 2,
  },
  celulaEticheta: { ...text.eticheta, fontSize: 10 },
  celulaValoare: { ...text.corpTare, fontSize: 19 },
  celulaSufix: { ...text.mic, fontSize: 12, fontWeight: '500' },
  celulaDif: { fontSize: 11, fontWeight: '700' },

  sectiune: { gap: spatii.s },
  chipuri: { gap: spatii.s, paddingRight: spatii.l, paddingBottom: spatii.xs },
  chip: {
    paddingHorizontal: spatii.m,
    paddingVertical: spatii.s,
    borderRadius: raze.pastila,
    backgroundColor: culori.card,
  },
  chipActiv: { backgroundColor: culori.accent },
  chipText: { fontSize: 13, fontWeight: '700', color: culori.textSecundar },
  chipTextActiv: { color: culori.peAccent },

  randIstoric: { gap: spatii.xs },
  randSus: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  randData: { ...text.corpTare, fontSize: 14 },
  randValori: { ...text.mic, fontSize: 12, lineHeight: 18 },

  nota: { ...text.mic, fontSize: 12, lineHeight: 18, color: culori.textTertiar },

  modal: { flex: 1, backgroundColor: culori.fundal },
  modalAntet: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spatii.l,
    paddingTop: Platform.OS === 'web' ? spatii.l : 52,
    paddingBottom: spatii.m,
  },
  modalTitlu: { ...text.sectiune },
  modalProgres: { paddingHorizontal: spatii.l, gap: spatii.s },
  modalHint: { ...text.mic, fontSize: 12 },
  modalContinut: { padding: spatii.l, gap: spatii.m },
  modalJos: {
    padding: spatii.l,
    borderTopWidth: 1,
    borderTopColor: culori.margine,
  },
});
