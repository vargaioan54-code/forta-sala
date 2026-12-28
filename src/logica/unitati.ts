import { useDepozit } from '@/date/depozit';
import { Unitati } from '@/date/tipuri';

import { formatNumar, formatZecimal } from './statistici';

const LB_PE_KG = 2.2046226218;

// Greutățile se stochează întotdeauna în kg. Conversia se face doar la afișare
// și la citirea câmpurilor de introducere, ca istoricul să rămână comparabil
// dacă utilizatorul schimbă unitatea.
export const dinKg = (kg: number, u: Unitati) => (u === 'lbs' ? kg * LB_PE_KG : kg);
export const inKg = (valoare: number, u: Unitati) => (u === 'lbs' ? valoare / LB_PE_KG : valoare);

export const numeUnitate = (u: Unitati) => (u === 'lbs' ? 'lb' : 'kg');

/** Unitatea aleasă în Profil. Implicit kg până se încarcă depozitul. */
export function useUnitati(): Unitati {
  const { date } = useDepozit((d) => d.preferinte.unitati);
  return date ?? 'kg';
}

/** 82,5 kg · 181,9 lb */
export const formatGreutate = (kg: number, u: Unitati) =>
  `${formatZecimal(dinKg(kg, u))} ${numeUnitate(u)}`;

/** Fără sufix, pentru coloane de tabel și câmpuri. */
export const greutateScurta = (kg: number, u: Unitati) => formatZecimal(dinKg(kg, u));

/** Valoarea brută dintr-un TextInput; gol pentru 0 ca să rămână vizibil placeholderul. */
export const campGreutate = (kg: number, u: Unitati) =>
  kg ? formatZecimal(dinKg(kg, u)) : '';

/** Citește ce a tastat utilizatorul (virgulă sau punct) și întoarce kg pentru stocare. */
export const citesteGreutate = (text: string, u: Unitati) =>
  inKg(Number(text.replace(',', '.')) || 0, u);

/** Volum total: tone pentru kg, mii de livre pentru lbs. */
export function formatVolum(kg: number, u: Unitati = 'kg') {
  if (u === 'lbs') {
    return `${formatNumar(Math.round(kg * LB_PE_KG))} lb`;
  }
  if (kg >= 1000) return `${(kg / 1000).toFixed(kg >= 10000 ? 0 : 1).replace('.', ',')} t`;
  return `${Math.round(kg)} kg`;
}
