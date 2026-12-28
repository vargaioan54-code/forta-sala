import Ionicons from '@expo/vector-icons/Ionicons';
import { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';

import { culori, raze, spatii, text as T } from '@/tema';

export function Card({
  children,
  style,
  onPress,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [s.card, pressed && s.apasat, style]}>
        {children}
      </Pressable>
    );
  }
  return <View style={[s.card, style]}>{children}</View>;
}

export function Buton({
  titlu,
  onPress,
  icona,
  varianta = 'primar',
  dezactivat,
  style,
}: {
  titlu: string;
  onPress?: () => void;
  icona?: keyof typeof Ionicons.glyphMap;
  varianta?: 'primar' | 'secundar' | 'fantoma' | 'pericol';
  dezactivat?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const fundal =
    varianta === 'primar'
      ? culori.accent
      : varianta === 'secundar'
        ? culori.cardRidicat
        : 'transparent';
  const culoareText =
    varianta === 'primar'
      ? culori.peAccent
      : varianta === 'pericol'
        ? culori.eroare
        : culori.text;

  return (
    <Pressable
      onPress={dezactivat ? undefined : onPress}
      style={({ pressed }) => [
        s.buton,
        { backgroundColor: fundal },
        varianta === 'fantoma' && s.butonFantoma,
        pressed && !dezactivat && s.apasat,
        dezactivat && s.dezactivat,
        style,
      ]}>
      {icona ? <Ionicons name={icona} size={18} color={culoareText} /> : null}
      <Text style={[s.butonText, { color: culoareText }]}>{titlu}</Text>
    </Pressable>
  );
}

export function Chip({
  titlu,
  activ,
  onPress,
}: {
  titlu: string;
  activ?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [s.chip, activ && s.chipActiv, pressed && s.apasat]}>
      <Text style={[s.chipText, activ && s.chipTextActiv]}>{titlu}</Text>
    </Pressable>
  );
}

export function Segmentat<V extends string>({
  optiuni,
  valoare,
  onSchimba,
}: {
  optiuni: { valoare: V; eticheta: string }[];
  valoare: V;
  onSchimba: (v: V) => void;
}) {
  return (
    <View style={s.segmentat}>
      {optiuni.map((o) => {
        const activ = o.valoare === valoare;
        return (
          <Pressable
            key={o.valoare}
            onPress={() => onSchimba(o.valoare)}
            style={[s.segment, activ && s.segmentActiv]}>
            <Text style={[s.segmentText, activ && s.segmentTextActiv]}>{o.eticheta}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function BaraProgres({ valoare, inaltime = 8 }: { valoare: number; inaltime?: number }) {
  const procent = Math.max(0, Math.min(1, valoare)) * 100;
  return (
    <View style={[s.baraFundal, { height: inaltime, borderRadius: inaltime / 2 }]}>
      <View
        style={[
          s.baraUmplere,
          { width: `${procent}%`, borderRadius: inaltime / 2 },
        ]}
      />
    </View>
  );
}

export function Segmente({ total, facute }: { total: number; facute: number }) {
  return (
    <View style={s.segmente}>
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={[s.segmentBara, i < facute && s.segmentBaraPlin]} />
      ))}
    </View>
  );
}

export function Camp({
  eticheta,
  sufix,
  style,
  ...rest
}: TextInputProps & { eticheta?: string; sufix?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={style}>
      {eticheta ? <Text style={s.campEticheta}>{eticheta}</Text> : null}
      <View style={s.campCutie}>
        <TextInput
          placeholderTextColor={culori.textTertiar}
          {...rest}
          style={s.campInput}
        />
        {sufix ? <Text style={s.campSufix}>{sufix}</Text> : null}
      </View>
    </View>
  );
}

export function Gol({
  icona = 'sparkles-outline',
  titlu,
  mesaj,
  actiune,
}: {
  icona?: keyof typeof Ionicons.glyphMap;
  titlu: string;
  mesaj: string;
  actiune?: { titlu: string; onPress: () => void };
}) {
  return (
    <View style={s.gol}>
      <View style={s.golCerc}>
        <Ionicons name={icona} size={28} color={culori.accent} />
      </View>
      <Text style={s.golTitlu}>{titlu}</Text>
      <Text style={s.golMesaj}>{mesaj}</Text>
      {actiune ? (
        <Buton titlu={actiune.titlu} onPress={actiune.onPress} style={s.golButon} />
      ) : null}
    </View>
  );
}

export function Incarcare({ mesaj }: { mesaj?: string }) {
  return (
    <View style={s.incarcare}>
      <ActivityIndicator color={culori.accent} />
      {mesaj ? <Text style={s.incarcareText}>{mesaj}</Text> : null}
    </View>
  );
}

export function TitluSectiune({
  titlu,
  actiune,
}: {
  titlu: string;
  actiune?: { titlu: string; onPress: () => void };
}) {
  return (
    <View style={s.titluRand}>
      <Text style={s.titluSectiune}>{titlu}</Text>
      {actiune ? (
        <Pressable onPress={actiune.onPress} hitSlop={8}>
          <Text style={s.titluActiune}>{actiune.titlu}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function Eticheta({ titlu, ton = 'neutru' }: { titlu: string; ton?: 'neutru' | 'accent' }) {
  return (
    <Text style={[s.badge, ton === 'accent' && s.badgeAccent]} numberOfLines={1}>
      {titlu}
    </Text>
  );
}

const s = StyleSheet.create({
  card: {
    backgroundColor: culori.card,
    borderRadius: raze.mare,
    padding: spatii.l,
  },
  apasat: { opacity: 0.72 },
  dezactivat: { opacity: 0.4 },

  buton: {
    alignItems: 'center',
    borderRadius: raze.mediu,
    flexDirection: 'row',
    gap: spatii.s,
    justifyContent: 'center',
    paddingHorizontal: spatii.l,
    paddingVertical: 15,
  },
  butonFantoma: { borderColor: culori.margine, borderWidth: 1 },
  butonText: { fontSize: 15.5, fontWeight: '800' },

  chip: {
    backgroundColor: culori.card,
    borderRadius: raze.pastila,
    paddingHorizontal: 15,
    paddingVertical: 9,
  },
  chipActiv: { backgroundColor: culori.accent },
  chipText: { color: culori.textSecundar, fontSize: 13, fontWeight: '700' },
  chipTextActiv: { color: culori.peAccent },

  segmentat: {
    backgroundColor: culori.card,
    borderRadius: raze.pastila,
    flexDirection: 'row',
    padding: 4,
  },
  segment: {
    alignItems: 'center',
    borderRadius: raze.pastila,
    flex: 1,
    paddingVertical: 10,
  },
  segmentActiv: { backgroundColor: culori.accent },
  segmentText: { color: culori.textSecundar, fontSize: 13.5, fontWeight: '700' },
  segmentTextActiv: { color: culori.peAccent, fontWeight: '800' },

  baraFundal: { backgroundColor: culori.bara, overflow: 'hidden', width: '100%' },
  baraUmplere: { backgroundColor: culori.accent, height: '100%' },

  segmente: { flexDirection: 'row', gap: 6 },
  segmentBara: {
    backgroundColor: culori.bara,
    borderRadius: 3,
    flex: 1,
    height: 6,
  },
  segmentBaraPlin: { backgroundColor: culori.accent },

  campEticheta: {
    color: culori.textSecundar,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  campCutie: {
    alignItems: 'center',
    backgroundColor: culori.camp,
    borderRadius: raze.mic,
    flexDirection: 'row',
    paddingHorizontal: 12,
  },
  campInput: {
    color: culori.text,
    flex: 1,
    // minWidth: 0 — fără el, lățimea intrinsecă a inputului umflă câmpul peste marginea ecranului
    minWidth: 0,
    fontSize: 15,
    fontWeight: '600',
    paddingVertical: 12,
  },
  campSufix: { color: culori.textTertiar, fontSize: 13, fontWeight: '700' },

  gol: { alignItems: 'center', gap: spatii.s, padding: spatii.xxl },
  golCerc: {
    alignItems: 'center',
    backgroundColor: culori.accentStins,
    borderRadius: raze.pastila,
    height: 60,
    justifyContent: 'center',
    marginBottom: spatii.xs,
    width: 60,
  },
  golTitlu: { ...T.sectiune, textAlign: 'center' },
  golMesaj: {
    color: culori.textSecundar,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  golButon: { marginTop: spatii.m, paddingHorizontal: spatii.xxl },

  incarcare: { alignItems: 'center', gap: spatii.m, padding: spatii.xxl },
  incarcareText: { color: culori.textSecundar, fontSize: 13 },

  titluRand: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spatii.m,
  },
  titluSectiune: { ...T.sectiune },
  titluActiune: { color: culori.accent, fontSize: 13, fontWeight: '700' },

  badge: {
    backgroundColor: culori.camp,
    borderRadius: 7,
    color: culori.textSecundar,
    fontSize: 11,
    fontWeight: '700',
    overflow: 'hidden',
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  badgeAccent: { backgroundColor: culori.accentStins, color: culori.accent },
});
