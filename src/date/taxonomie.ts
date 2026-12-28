import Ionicons from '@expo/vector-icons/Ionicons';

import { EchipamentId, GrupaId, Nivel, Obiectiv } from './tipuri';

export const GRUPE: { id: GrupaId; nume: string; zona: 'sus' | 'jos' | 'trunchi' | 'general' }[] = [
  { id: 'piept', nume: 'Piept', zona: 'sus' },
  { id: 'spate', nume: 'Spate', zona: 'sus' },
  { id: 'umeri', nume: 'Umeri', zona: 'sus' },
  { id: 'biceps', nume: 'Biceps', zona: 'sus' },
  { id: 'triceps', nume: 'Triceps', zona: 'sus' },
  { id: 'antebrate', nume: 'Antebrațe', zona: 'sus' },
  { id: 'trapez', nume: 'Trapez', zona: 'sus' },
  { id: 'abdomen', nume: 'Abdomen', zona: 'trunchi' },
  { id: 'lombari', nume: 'Lombari', zona: 'trunchi' },
  { id: 'fesieri', nume: 'Fesieri', zona: 'jos' },
  { id: 'cvadricepsi', nume: 'Cvadricepși', zona: 'jos' },
  { id: 'femurali', nume: 'Femurali', zona: 'jos' },
  { id: 'gambe', nume: 'Gambe', zona: 'jos' },
  { id: 'cardio', nume: 'Cardio', zona: 'general' },
  { id: 'mobilitate', nume: 'Mobilitate', zona: 'general' },
  { id: 'incalzire', nume: 'Încălzire', zona: 'general' },
];

export const NUME_GRUPA: Record<GrupaId, string> = Object.fromEntries(
  GRUPE.map((g) => [g.id, g.nume]),
) as Record<GrupaId, string>;

export const ECHIPAMENTE: { id: EchipamentId; nume: string }[] = [
  { id: 'bara', nume: 'Bară' },
  { id: 'gantere', nume: 'Gantere' },
  { id: 'aparat', nume: 'Aparat' },
  { id: 'cablu', nume: 'Cablu' },
  { id: 'kettlebell', nume: 'Kettlebell' },
  { id: 'banda', nume: 'Bandă elastică' },
  { id: 'corp', nume: 'Greutatea corpului' },
  { id: 'bancă', nume: 'Bancă' },
  { id: 'bara-fixa', nume: 'Bară fixă' },
  { id: 'minge', nume: 'Minge' },
  { id: 'rola', nume: 'Rolă de masaj' },
  { id: 'altele', nume: 'Altele' },
];

export const NUME_ECHIPAMENT: Record<EchipamentId, string> = Object.fromEntries(
  ECHIPAMENTE.map((e) => [e.id, e.nume]),
) as Record<EchipamentId, string>;

export const NIVELURI: { id: Nivel; nume: string; descriere: string }[] = [
  { id: 'incepator', nume: 'Începător', descriere: 'Sub 6 luni de antrenament constant' },
  { id: 'intermediar', nume: 'Intermediar', descriere: 'Între 6 luni și 2 ani' },
  { id: 'avansat', nume: 'Avansat', descriere: 'Peste 2 ani de antrenament structurat' },
];

export const NUME_NIVEL: Record<Nivel, string> = {
  incepator: 'Începător',
  intermediar: 'Intermediar',
  avansat: 'Avansat',
};

export const OBIECTIVE: {
  id: Obiectiv;
  nume: string;
  descriere: string;
  icona: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    id: 'masa',
    nume: 'Creșterea masei musculare',
    descriere: 'Volum mai mare, 8-12 repetări',
    icona: 'body-outline',
  },
  {
    id: 'forta',
    nume: 'Dezvoltarea forței',
    descriere: 'Greutăți mari, 3-6 repetări, pauze lungi',
    icona: 'barbell-outline',
  },
  {
    id: 'conditie',
    nume: 'Îmbunătățirea condiției fizice',
    descriere: 'Repetări multe, pauze scurte, cardio',
    icona: 'flash-outline',
  },
  {
    id: 'mentinere',
    nume: 'Menținerea formei fizice',
    descriere: 'Antrenament echilibrat, fără progresie agresivă',
    icona: 'shield-checkmark-outline',
  },
  {
    id: 'mobilitate',
    nume: 'Mobilitate',
    descriere: 'Amplitudine, flexibilitate, prevenirea accidentărilor',
    icona: 'accessibility-outline',
  },
];

export const NUME_OBIECTIV: Record<Obiectiv, string> = Object.fromEntries(
  OBIECTIVE.map((o) => [o.id, o.nume]),
) as Record<Obiectiv, string>;

export const ZILE_SCURT = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
export const ZILE_LUNG = [
  'luni',
  'marți',
  'miercuri',
  'joi',
  'vineri',
  'sâmbătă',
  'duminică',
];
export const LUNI = [
  'ianuarie',
  'februarie',
  'martie',
  'aprilie',
  'mai',
  'iunie',
  'iulie',
  'august',
  'septembrie',
  'octombrie',
  'noiembrie',
  'decembrie',
];
export const LUNI_SCURT = [
  'ian.',
  'feb.',
  'mar.',
  'apr.',
  'mai',
  'iun.',
  'iul.',
  'aug.',
  'sep.',
  'oct.',
  'nov.',
  'dec.',
];

/** 1 = luni ... 7 = duminică (ISO), spre deosebire de Date.getDay() unde 0 = duminică. */
export const ziISO = (d: Date) => ((d.getDay() + 6) % 7) + 1;

export const dataLizibila = (iso: string) => {
  const [a, l, z] = iso.split('-').map(Number);
  const d = new Date(a, l - 1, z);
  return `${ZILE_LUNG[ziISO(d) - 1]}, ${z} ${LUNI[l - 1]}`;
};

export const dataScurta = (iso: string) => {
  const [, l, z] = iso.split('-').map(Number);
  return `${z} ${LUNI_SCURT[l - 1]}`;
};
