// Pregătește loturi de tradus. Partea mecanică (grupă, echipament, nivel,
// mecanică, poze) e calculată aici, ca traducătorii să scrie doar textul.
import fs from 'node:fs';

const sel = JSON.parse(fs.readFileSync('scripts/selectie.json', 'utf8'));

const GRUPA = {
  abdominals: 'abdomen', abductors: 'fesieri', adductors: 'cvadricepsi',
  biceps: 'biceps', calves: 'gambe', chest: 'piept', forearms: 'antebrate',
  glutes: 'fesieri', hamstrings: 'femurali', lats: 'spate', 'lower back': 'lombari',
  'middle back': 'spate', neck: 'trapez', quadriceps: 'cvadricepsi',
  shoulders: 'umeri', traps: 'trapez', triceps: 'triceps',
};

const ECHIP = {
  barbell: 'bara', dumbbell: 'gantere', machine: 'aparat', cable: 'cablu',
  kettlebells: 'kettlebell', bands: 'banda', 'body only': 'corp',
  'e-z curl bar': 'bara', 'exercise ball': 'minge', 'medicine ball': 'minge',
  'foam roll': 'rola', other: 'altele',
};

const NIVEL = { beginner: 'incepator', intermediate: 'intermediar', expert: 'avansat' };
const MEC = { compound: 'compus', isolation: 'izolare' };

const LOTURI = {
  '1-trunchi-superior': ['piept', 'spate', 'umeri'],
  '2-brate': ['biceps', 'triceps', 'antebrate', 'trapez'],
  '3-trunchi-picioare': ['abdomen', 'lombari', 'fesieri', 'cvadricepsi'],
  '4-posterior-cardio': ['femurali', 'gambe', 'cardio', 'mobilitate', 'incalzire'],
};

const uniq = (a) => [...new Set(a)];

for (const [lot, grupe] of Object.entries(LOTURI)) {
  const items = sel
    .filter((e) => grupe.includes(e.grupa))
    .map((e) => ({
      id: e.id,
      grupa: e.grupa,
      numeEn: e.numeEn,
      echipament: ECHIP[e.echipament] ?? 'altele',
      nivel: NIVEL[e.nivel] ?? 'intermediar',
      mecanica: MEC[e.mecanica] ?? 'compus',
      muschiPrimari: uniq(e.muschiPrimari.map((m) => GRUPA[m]).filter(Boolean)),
      muschiSecundari: uniq(e.muschiSecundari.map((m) => GRUPA[m]).filter(Boolean)),
      poze: e.poze,
      instructiuniEn: e.pasiEn,
    }));
  fs.writeFileSync(`scripts/lot-${lot}.json`, JSON.stringify(items, null, 1));
  console.log(lot, items.length);
}
