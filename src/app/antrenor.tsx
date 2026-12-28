import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ComponentRef, useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { citeste, idNou } from '@/date/depozit';
import { dupaId } from '@/date/exercitii';
import {
  AI_ACTIV,
  Mesaj,
  SUGESTII,
  raspundeAI,
  raspundeLocal,
} from '@/logica/antrenor';
import { culori, raze, spatii, text } from '@/tema';

const SALUT: Mesaj = {
  id: 'salut',
  rol: 'antrenor',
  sursa: 'local',
  text: [
    'Sunt antrenorul din FORȚĂ. Te pot ajuta cu execuția exercițiilor, alternative, structura unui plan, interpretarea progresului tău și terminologie.',
    '',
    'Nu dau sfaturi medicale și nu te voi încuraja niciodată să te antrenezi prin durere.',
  ].join('\n'),
};

export default function Antrenor() {
  const router = useRouter();
  const [mesaje, setMesaje] = useState<Mesaj[]>([SALUT]);
  const [intrare, setIntrare] = useState('');
  const [lucrez, setLucrez] = useState(false);
  const [avertisment, setAvertisment] = useState<string | null>(null);
  const derulare = useRef<ComponentRef<typeof ScrollView>>(null);

  const trimite = useCallback(
    async (brut: string) => {
      const intrebare = brut.trim();
      if (!intrebare || lucrez) return;

      const alMeu: Mesaj = { id: idNou(), rol: 'utilizator', text: intrebare, sursa: 'local' };
      const istoric = mesaje;
      setMesaje((p) => [...p, alMeu]);
      setIntrare('');
      setLucrez(true);
      setAvertisment(null);

      const depozit = await citeste();

      let raspuns: Mesaj;
      if (AI_ACTIV) {
        try {
          const t = await raspundeAI(intrebare, istoric, depozit);
          raspuns = { id: idNou(), rol: 'antrenor', text: t, sursa: 'ai' };
        } catch (e) {
          const local = raspundeLocal(intrebare, depozit);
          setAvertisment(
            e instanceof Error ? e.message : 'Serviciul AI nu a răspuns. Am folosit modul local.',
          );
          raspuns = {
            id: idNou(),
            rol: 'antrenor',
            text: local.text,
            exercitii: local.exercitii,
            sursa: 'local',
          };
        }
      } else {
        const local = raspundeLocal(intrebare, depozit);
        raspuns = {
          id: idNou(),
          rol: 'antrenor',
          text: local.text,
          exercitii: local.exercitii,
          sursa: 'local',
        };
      }

      setMesaje((p) => [...p, raspuns]);
      setLucrez(false);
      requestAnimationFrame(() => derulare.current?.scrollToEnd({ animated: true }));
    },
    [lucrez, mesaje],
  );

  return (
    <KeyboardAvoidingView
      style={st.ecran}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={92}
    >
      <View style={st.stare}>
        <View style={[st.bulina, { backgroundColor: AI_ACTIV ? culori.accent : culori.textTertiar }]} />
        <Text style={st.stareText}>
          {AI_ACTIV
            ? 'Mod AI activ — răspunsurile sunt generate online.'
            : 'Mod local — funcționează offline, fără niciun serviciu plătit.'}
        </Text>
      </View>

      <ScrollView
        ref={derulare}
        style={{ flex: 1 }}
        contentContainerStyle={st.continut}
        onContentSizeChange={() => derulare.current?.scrollToEnd({ animated: true })}
        keyboardShouldPersistTaps="handled"
      >
        {mesaje.map((m) => (
          <Bula key={m.id} mesaj={m} onExercitiu={(id) => router.push(`/exercitiu/${id}`)} />
        ))}

        {lucrez && (
          <View style={[st.bula, st.bulaAntrenor, st.gandeste]}>
            <ActivityIndicator size="small" color={culori.accent} />
            <Text style={st.gandesteText}>Mă gândesc…</Text>
          </View>
        )}

        {avertisment && (
          <View style={st.avertisment}>
            <Ionicons name="cloud-offline-outline" size={16} color={culori.avertisment} />
            <Text style={st.avertismentText}>{avertisment}</Text>
          </View>
        )}
      </ScrollView>

      {mesaje.length <= 1 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={st.sugestiiBara}
          contentContainerStyle={st.sugestii}
        >
          {SUGESTII.map((s) => (
            <Pressable key={s} style={st.sugestie} onPress={() => void trimite(s)}>
              <Text style={st.sugestieText}>{s}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}

      <View style={st.jos}>
        <TextInput
          style={st.camp}
          value={intrare}
          onChangeText={setIntrare}
          placeholder="Întreabă ceva despre antrenament…"
          placeholderTextColor={culori.textTertiar}
          multiline
          onSubmitEditing={() => void trimite(intrare)}
          blurOnSubmit={false}
        />
        <Pressable
          style={[st.trimite, (!intrare.trim() || lucrez) && st.trimiteStins]}
          onPress={() => void trimite(intrare)}
          disabled={!intrare.trim() || lucrez}
        >
          <Ionicons name="arrow-up" size={20} color={culori.peAccent} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

function Bula({ mesaj, onExercitiu }: { mesaj: Mesaj; onExercitiu: (id: string) => void }) {
  const alMeu = mesaj.rol === 'utilizator';

  return (
    <View style={[st.bula, alMeu ? st.bulaUtilizator : st.bulaAntrenor]}>
      <Formatat text={mesaj.text} alMeu={alMeu} />

      {mesaj.exercitii && mesaj.exercitii.length > 0 && (
        <View style={st.linkuri}>
          {mesaj.exercitii
            .map((id) => dupaId(id))
            .filter((e) => e !== undefined)
            .slice(0, 4)
            .map((e) => (
              <Pressable key={e.id} style={st.link} onPress={() => onExercitiu(e.id)}>
                <Ionicons name="barbell-outline" size={13} color={culori.accent} />
                <Text style={st.linkText} numberOfLines={1}>
                  {e.nume}
                </Text>
              </Pressable>
            ))}
        </View>
      )}
    </View>
  );
}

/** Randare minimală de markdown: **accent** și liste cu • sau 1. */
function Formatat({ text: brut, alMeu }: { text: string; alMeu: boolean }) {
  const culoareText = alMeu ? culori.peAccent : culori.text;

  return (
    <View style={{ gap: 2 }}>
      {brut.split('\n').map((linie, i) => {
        if (linie.trim() === '') return <View key={i} style={{ height: spatii.s }} />;

        const lista = /^[•\d]/.test(linie.trim());
        return (
          <Text
            key={i}
            style={[
              st.linie,
              { color: culoareText },
              lista && { paddingLeft: spatii.s },
            ]}
          >
            {linie.split(/(\*\*[^*]+\*\*)/g).map((bucata, j) =>
              bucata.startsWith('**') && bucata.endsWith('**') ? (
                <Text key={j} style={{ fontWeight: '800' }}>
                  {bucata.slice(2, -2)}
                </Text>
              ) : (
                bucata
              ),
            )}
          </Text>
        );
      })}
    </View>
  );
}

const st = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: culori.fundal },

  stare: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spatii.s,
    paddingHorizontal: spatii.l,
    paddingVertical: spatii.s,
    backgroundColor: culori.card,
  },
  bulina: { width: 7, height: 7, borderRadius: raze.pastila },
  stareText: { ...text.mic, fontSize: 11, flex: 1 },

  continut: { padding: spatii.l, gap: spatii.m, paddingBottom: spatii.xl },

  bula: { maxWidth: '88%', borderRadius: raze.mare, padding: spatii.m },
  bulaUtilizator: { alignSelf: 'flex-end', backgroundColor: culori.accent },
  bulaAntrenor: { alignSelf: 'flex-start', backgroundColor: culori.card },
  linie: { fontSize: 14, lineHeight: 21, fontWeight: '500' },

  gandeste: { flexDirection: 'row', alignItems: 'center', gap: spatii.s },
  gandesteText: { ...text.mic, fontSize: 13 },

  linkuri: { gap: spatii.xs, marginTop: spatii.s },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spatii.xs,
    backgroundColor: culori.cardRidicat,
    borderRadius: raze.mic,
    paddingHorizontal: spatii.s,
    paddingVertical: 6,
  },
  linkText: { fontSize: 12, fontWeight: '700', color: culori.accent, flex: 1 },

  avertisment: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spatii.s,
    backgroundColor: culori.card,
    borderRadius: raze.mic,
    padding: spatii.s,
  },
  avertismentText: { ...text.mic, fontSize: 11, color: culori.avertisment, flex: 1 },

  sugestiiBara: { flexGrow: 0, flexShrink: 0 },
  sugestii: {
    alignItems: 'flex-start',
    gap: spatii.s,
    paddingBottom: spatii.s,
    paddingHorizontal: spatii.l,
  },
  sugestie: {
    backgroundColor: culori.card,
    borderWidth: 1,
    borderColor: culori.margine,
    borderRadius: raze.pastila,
    paddingHorizontal: spatii.m,
    paddingVertical: spatii.s,
  },
  sugestieText: { fontSize: 12, fontWeight: '700', color: culori.textSecundar },

  jos: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spatii.s,
    padding: spatii.m,
    borderTopWidth: 1,
    borderTopColor: culori.margine,
    backgroundColor: culori.fundal,
  },
  camp: {
    flex: 1,
    maxHeight: 120,
    backgroundColor: culori.camp,
    borderRadius: raze.mare,
    paddingHorizontal: spatii.m,
    paddingVertical: spatii.m,
    color: culori.text,
    fontSize: 14,
  },
  trimite: {
    width: 42,
    height: 42,
    borderRadius: raze.pastila,
    backgroundColor: culori.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trimiteStins: { opacity: 0.35 },
});
