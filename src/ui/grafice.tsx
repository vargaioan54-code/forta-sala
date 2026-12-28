import { useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop } from 'react-native-svg';

import { Punct } from '@/logica/statistici';
import { culori, raze, spatii } from '@/tema';

/** Grafic de linie cu zonă umplută. Datele vin exclusiv din sesiunile reale. */
export function GraficLinie({
  puncte,
  inaltime = 160,
  formateaza = (v: number) => `${Math.round(v)}`,
}: {
  puncte: Punct[];
  inaltime?: number;
  formateaza?: (v: number) => string;
}) {
  const [latime, setLatime] = useState(0);
  const [selectat, setSelectat] = useState<number | null>(null);

  const masoara = (e: LayoutChangeEvent) => setLatime(e.nativeEvent.layout.width);

  if (puncte.length === 0) {
    return (
      <View style={[s.gol, { height: inaltime }]}>
        <Text style={s.golText}>Nu există date pentru perioada aleasă</Text>
      </View>
    );
  }

  const padStanga = 6;
  const padJos = 22;
  const h = inaltime - padJos;
  const w = Math.max(0, latime - padStanga * 2);

  const valori = puncte.map((p) => p.valoare);
  const max = Math.max(...valori);
  const min = Math.min(...valori);
  const interval = max - min || max || 1;
  const baza = puncte.length > 1 ? min - interval * 0.15 : 0;
  const varf = max + interval * 0.15;

  const x = (i: number) =>
    padStanga + (puncte.length === 1 ? w / 2 : (i / (puncte.length - 1)) * w);
  const y = (v: number) => h - ((v - baza) / (varf - baza || 1)) * (h - 10) - 5;

  const cale = puncte.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(p.valoare)}`).join(' ');
  const zona = `${cale} L${x(puncte.length - 1)},${h} L${x(0)},${h} Z`;

  const activ = selectat ?? puncte.length - 1;

  return (
    <View onLayout={masoara}>
      {latime > 0 ? (
        <>
          <View style={s.valoareRand}>
            <Text style={s.valoareMare}>{formateaza(puncte[activ].valoare)}</Text>
            <Text style={s.valoareData}>{puncte[activ].data.split('-').reverse().join('.')}</Text>
          </View>
          <Svg width={latime} height={inaltime}>
            <Defs>
              <LinearGradient id="umplere" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={culori.accent} stopOpacity="0.28" />
                <Stop offset="1" stopColor={culori.accent} stopOpacity="0" />
              </LinearGradient>
            </Defs>
            {[0.25, 0.5, 0.75].map((f) => (
              <Line
                key={f}
                x1={padStanga}
                y1={h * f}
                x2={latime - padStanga}
                y2={h * f}
                stroke={culori.margine}
                strokeWidth={1}
              />
            ))}
            <Path d={zona} fill="url(#umplere)" />
            <Path
              d={cale}
              stroke={culori.accent}
              strokeWidth={2.5}
              fill="none"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {puncte.map((p, i) => (
              <Circle
                key={p.data + i}
                cx={x(i)}
                cy={y(p.valoare)}
                r={i === activ ? 5 : 2.5}
                fill={i === activ ? culori.accent : culori.fundal}
                stroke={culori.accent}
                strokeWidth={2}
              />
            ))}
          </Svg>
          <View style={[s.atingeri, { height: inaltime }]}>
            {puncte.map((p, i) => (
              <Pressable
                key={p.data + i}
                onPress={() => setSelectat(i)}
                style={s.atingere}
              />
            ))}
          </View>
        </>
      ) : (
        <View style={{ height: inaltime }} />
      )}
    </View>
  );
}

/** Grafic cu bare verticale — volum pe zi / pe săptămână. */
export function GraficBare({
  puncte,
  inaltime = 140,
  etichete,
  formateaza = (v: number) => `${Math.round(v)}`,
}: {
  puncte: Punct[];
  inaltime?: number;
  etichete?: string[];
  formateaza?: (v: number) => string;
}) {
  const [selectat, setSelectat] = useState<number | null>(null);

  if (puncte.length === 0) {
    return (
      <View style={[s.gol, { height: inaltime }]}>
        <Text style={s.golText}>Nu există date pentru perioada aleasă</Text>
      </View>
    );
  }

  const max = Math.max(...puncte.map((p) => p.valoare), 1);

  return (
    <View>
      {selectat !== null ? (
        <View style={s.valoareRand}>
          <Text style={s.valoareMare}>{formateaza(puncte[selectat].valoare)}</Text>
          <Text style={s.valoareData}>
            {puncte[selectat].data.split('-').reverse().join('.')}
          </Text>
        </View>
      ) : null}
      <View style={[s.bare, { height: inaltime }]}>
        {puncte.map((p, i) => (
          <Pressable
            key={p.data + i}
            onPress={() => setSelectat(selectat === i ? null : i)}
            style={s.bareCol}>
            <View
              style={[
                s.bara,
                {
                  height: `${Math.max(p.valoare > 0 ? 4 : 1.5, (p.valoare / max) * 100)}%`,
                },
                p.valoare === 0 && s.baraGoala,
                selectat === i && s.baraSelectata,
              ]}
            />
            {etichete ? <Text style={s.bareEticheta}>{etichete[i] ?? ''}</Text> : null}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

/** Bare orizontale — distribuția volumului pe grupe musculare. */
export function BareOrizontale({
  randuri,
  formateaza = (v: number) => `${Math.round(v)}`,
}: {
  randuri: { eticheta: string; valoare: number }[];
  formateaza?: (v: number) => string;
}) {
  if (randuri.length === 0) {
    return <Text style={s.golText}>Nu există date încă</Text>;
  }
  const max = Math.max(...randuri.map((r) => r.valoare), 1);

  return (
    <View style={s.orizontale}>
      {randuri.map((r) => (
        <View key={r.eticheta} style={s.orizontalRand}>
          <Text style={s.orizontalEticheta} numberOfLines={1}>
            {r.eticheta}
          </Text>
          <View style={s.orizontalPista}>
            <View
              style={[s.orizontalUmplere, { width: `${(r.valoare / max) * 100}%` }]}
            />
          </View>
          <Text style={s.orizontalValoare}>{formateaza(r.valoare)}</Text>
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  gol: { alignItems: 'center', justifyContent: 'center' },
  golText: { color: culori.textTertiar, fontSize: 13, textAlign: 'center' },

  valoareRand: { alignItems: 'baseline', flexDirection: 'row', gap: spatii.s },
  valoareMare: { color: culori.text, fontSize: 24, fontWeight: '800' },
  valoareData: { color: culori.textTertiar, fontSize: 12, fontWeight: '600' },

  atingeri: { flexDirection: 'row', left: 0, position: 'absolute', right: 0, top: 0 },
  atingere: { flex: 1 },

  bare: { alignItems: 'flex-end', flexDirection: 'row', gap: 3, marginTop: spatii.s },
  bareCol: { alignItems: 'center', flex: 1, height: '100%', justifyContent: 'flex-end' },
  bara: {
    backgroundColor: culori.accent,
    borderRadius: 4,
    width: '100%',
  },
  baraGoala: { backgroundColor: culori.bara },
  baraSelectata: { backgroundColor: culori.text },
  bareEticheta: { color: culori.textTertiar, fontSize: 9, marginTop: 4 },

  orizontale: { gap: spatii.s },
  orizontalRand: { alignItems: 'center', flexDirection: 'row', gap: spatii.s },
  orizontalEticheta: {
    color: culori.textSecundar,
    fontSize: 12,
    fontWeight: '600',
    width: 82,
  },
  orizontalPista: {
    backgroundColor: culori.bara,
    borderRadius: raze.pastila,
    flex: 1,
    height: 8,
    overflow: 'hidden',
  },
  orizontalUmplere: {
    backgroundColor: culori.accent,
    borderRadius: raze.pastila,
    height: '100%',
  },
  orizontalValoare: {
    color: culori.text,
    fontSize: 11.5,
    fontWeight: '700',
    textAlign: 'right',
    width: 62,
  },
});
