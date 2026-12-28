import { dataISO } from '@/date/depozit';
import { dupaId } from '@/date/exercitii';
import { GrupaId, Sesiune } from '@/date/tipuri';

import { unuRM, volumSesiune } from './sesiune';

export type Perioada = '7' | '30' | '90' | '365' | 'tot';

export const PERIOADE: { valoare: Perioada; eticheta: string }[] = [
  { valoare: '7', eticheta: '7 zile' },
  { valoare: '30', eticheta: '30 zile' },
  { valoare: '90', eticheta: '90 zile' },
  { valoare: '365', eticheta: '1 an' },
  { valoare: 'tot', eticheta: 'Tot' },
];

export function inPerioada(sesiuni: Sesiune[], p: Perioada): Sesiune[] {
  if (p === 'tot') return sesiuni;
  const limita = new Date();
  limita.setDate(limita.getDate() - Number(p));
  const prag = dataISO(limita);
  return sesiuni.filter((s) => s.data >= prag);
}

export type Rezumat = {
  antrenamente: number;
  seturi: number;
  repetari: number;
  volum: number;
  minute: number;
  mediePeAntrenament: number;
};

export function rezumat(sesiuni: Sesiune[]): Rezumat {
  let seturi = 0;
  let repetari = 0;
  let volum = 0;
  let secunde = 0;

  for (const s of sesiuni) {
    secunde += s.durataSec;
    for (const e of s.exercitii) {
      for (const set of e.seturi) {
        if (!set.finalizat) continue;
        seturi++;
        repetari += set.repetari;
        volum += set.greutate * set.repetari;
      }
    }
  }

  return {
    antrenamente: sesiuni.length,
    seturi,
    repetari,
    volum,
    minute: Math.round(secunde / 60),
    mediePeAntrenament: sesiuni.length ? Math.round(volum / sesiuni.length) : 0,
  };
}

export type Punct = { data: string; valoare: number };

/** Serie de puncte pentru graficul de forță: cel mai bun 1RM estimat pe sesiune. */
export function serieForta(sesiuni: Sesiune[], exercitiuId?: string): Punct[] {
  const puncte: Punct[] = [];

  for (const s of [...sesiuni].sort((a, b) => a.data.localeCompare(b.data))) {
    let cel = 0;
    for (const e of s.exercitii) {
      if (exercitiuId && e.exercitiuId !== exercitiuId) continue;
      for (const set of e.seturi) {
        if (!set.finalizat || set.greutate <= 0) continue;
        cel = Math.max(cel, unuRM(set.greutate, set.repetari));
      }
    }
    if (cel > 0) puncte.push({ data: s.data, valoare: cel });
  }
  return puncte;
}

export function serieVolum(sesiuni: Sesiune[]): Punct[] {
  const peZi = new Map<string, number>();
  for (const s of sesiuni) {
    peZi.set(s.data, (peZi.get(s.data) ?? 0) + volumSesiune(s));
  }
  return [...peZi.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([data, valoare]) => ({ data, valoare }));
}

/** Volum pe fiecare din ultimele n zile, inclusiv zilele goale. */
export function volumPeZile(sesiuni: Sesiune[], n: number): Punct[] {
  const peZi = new Map<string, number>();
  for (const s of sesiuni) peZi.set(s.data, (peZi.get(s.data) ?? 0) + volumSesiune(s));

  const puncte: Punct[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = dataISO(d);
    puncte.push({ data: iso, valoare: peZi.get(iso) ?? 0 });
  }
  return puncte;
}

export function frecventaSaptamanala(sesiuni: Sesiune[]): number {
  if (sesiuni.length === 0) return 0;
  const date = sesiuni.map((s) => s.data).sort();
  const prima = Date.parse(date[0]);
  const ultima = Date.parse(date[date.length - 1]);
  const saptamani = Math.max(1, (ultima - prima) / (7 * 86400000));
  return Math.round((sesiuni.length / saptamani) * 10) / 10;
}

export function volumPeGrupa(sesiuni: Sesiune[]): { grupa: GrupaId; volum: number }[] {
  const harta = new Map<GrupaId, number>();
  for (const s of sesiuni) {
    for (const e of s.exercitii) {
      const def = dupaId(e.exercitiuId);
      if (!def) continue;
      const v = e.seturi
        .filter((x) => x.finalizat)
        .reduce((t, x) => t + x.greutate * x.repetari, 0);
      harta.set(def.grupa, (harta.get(def.grupa) ?? 0) + v);
    }
  }
  return [...harta.entries()]
    .map(([grupa, volum]) => ({ grupa, volum }))
    .sort((a, b) => b.volum - a.volum);
}

/** Zilele în care s-a antrenat, pentru calendarul de activitate. */
export function zileActive(sesiuni: Sesiune[]): Set<string> {
  return new Set(sesiuni.map((s) => s.data));
}

/** Evoluția unui singur exercițiu: fiecare sesiune în care apare. */
export function istoricExercitiu(sesiuni: Sesiune[], exercitiuId: string) {
  return sesiuni
    .filter((s) => s.exercitii.some((e) => e.exercitiuId === exercitiuId))
    .sort((a, b) => a.data.localeCompare(b.data))
    .map((s) => {
      const e = s.exercitii.find((x) => x.exercitiuId === exercitiuId)!;
      const finalizate = e.seturi.filter((x) => x.finalizat);
      const celMaiGreu = finalizate.reduce((m, x) => Math.max(m, x.greutate), 0);
      return {
        sesiuneId: s.id,
        data: s.data,
        seturi: finalizate.length,
        volum: finalizate.reduce((t, x) => t + x.greutate * x.repetari, 0),
        celMaiGreu,
        celMaiBun1RM: finalizate.reduce((m, x) => Math.max(m, unuRM(x.greutate, x.repetari)), 0),
      };
    });
}

/** Comparație între o sesiune și media sesiunilor anterioare cu același nume. */
export function comparaCuAnterioare(sesiune: Sesiune, toate: Sesiune[]) {
  const anterioare = toate.filter(
    (s) => s.id !== sesiune.id && s.nume === sesiune.nume && s.finalizata,
  );
  if (anterioare.length === 0) return null;

  const volumAcum = volumSesiune(sesiune);
  const medie =
    anterioare.reduce((t, s) => t + volumSesiune(s), 0) / anterioare.length;
  if (medie === 0) return null;

  return {
    volumAcum,
    medieAnterioara: Math.round(medie),
    diferentaProcent: Math.round(((volumAcum - medie) / medie) * 100),
    cateAnterioare: anterioare.length,
  };
}

/** În română „de" apare doar când ultimele două cifre sunt 0 sau 20-99: 7 minute, 20 de minute, 101 minute. */
export function plural(n: number, singular: string, pluralForma: string) {
  if (n === 1) return `1 ${singular}`;
  const rest = n % 100;
  return `${n} ${rest === 0 || rest >= 20 ? 'de ' : ''}${pluralForma}`;
}

/** O zecimală cu virgulă românească, fără „,0" inutil: 82,5 · 104 */
export const formatZecimal = (n: number) =>
  (Math.round(n * 10) / 10).toString().replace('.', ',');

export const formatNumar = (n: number) =>
  n.toLocaleString('ro-RO').replace(/ /g, '.');
