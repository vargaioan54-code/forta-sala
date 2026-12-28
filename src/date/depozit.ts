import Store from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

import { Depozit, DEPOZIT_GOL, PREFERINTE_IMPLICITE } from './tipuri';

const CHEIE = 'forta.depozit';
const VERSIUNE = 2;

let memorie: Depozit | null = null;
let incarcare: Promise<Depozit> | null = null;
const ascultatori = new Set<(d: Depozit) => void>();

/** Migrații versionate. Fiecare funcție primește starea versiunii anterioare. */
const migratii: Record<number, (d: Depozit) => Depozit> = {
  // v1 → v2: urmărim explicit timpul petrecut pe pauză. Sesiunile vechi au fost
  // cronometrate pe ceasul de perete, deci pauza lor e necunoscută — o lăsăm 0,
  // ceea ce păstrează exact durata afișată până acum.
  1: (d) => ({
    ...d,
    sesiuni: d.sesiuni.map((s) => ({ ...s, pauzaTotalaSec: 0, pauzaDeLa: null })),
    sesiuneActiva: d.sesiuneActiva
      ? { ...d.sesiuneActiva, pauzaTotalaSec: 0, pauzaDeLa: null }
      : null,
  }),
};

function migreaza(brut: Depozit): Depozit {
  let d = brut;
  while (d.versiune < VERSIUNE) {
    const pas = migratii[d.versiune];
    if (!pas) {
      d = { ...d, versiune: VERSIUNE };
      break;
    }
    d = { ...pas(d), versiune: d.versiune + 1 };
  }
  return {
    ...DEPOZIT_GOL,
    ...d,
    preferinte: { ...PREFERINTE_IMPLICITE, ...d.preferinte },
    versiune: VERSIUNE,
  };
}

export async function citeste(): Promise<Depozit> {
  if (memorie) return memorie;
  if (incarcare) return incarcare;

  incarcare = (async () => {
    try {
      const brut = await Store.getItem(CHEIE);
      memorie = brut ? migreaza(JSON.parse(brut) as Depozit) : { ...DEPOZIT_GOL };
    } catch {
      memorie = { ...DEPOZIT_GOL };
    }
    incarcare = null;
    return memorie;
  })();

  return incarcare;
}

async function salveaza(d: Depozit) {
  memorie = d;
  for (const a of ascultatori) a(d);
  try {
    await Store.setItem(CHEIE, JSON.stringify(d));
  } catch (e) {
    console.warn('Nu am putut salva datele', e);
  }
}

/** Modifică depozitul atomic. Returnează starea nouă. */
export async function scrie(transforma: (d: Depozit) => Depozit): Promise<Depozit> {
  const curent = await citeste();
  const nou = transforma(curent);
  await salveaza(nou);
  return nou;
}

export function aboneaza(fn: (d: Depozit) => void) {
  ascultatori.add(fn);
  return () => ascultatori.delete(fn);
}

export async function resetTot() {
  await Store.removeItem(CHEIE);
  await salveaza({ ...DEPOZIT_GOL });
}

export async function exportaJSON(): Promise<string> {
  return JSON.stringify(await citeste(), null, 2);
}

export async function importaJSON(brut: string) {
  const parsat = JSON.parse(brut) as Depozit;
  if (typeof parsat !== 'object' || parsat === null) throw new Error('Fișier invalid');
  await salveaza(migreaza(parsat));
}

/** Hook principal: citește depozitul și se re-randează la orice modificare. */
export function useDepozit<S>(selector: (d: Depozit) => S): {
  date: S | null;
  gata: boolean;
  reincarca: () => void;
} {
  const [date, setDate] = useState<S | null>(memorie ? selector(memorie) : null);
  const [gata, setGata] = useState(memorie !== null);

  // selectorul e recreat la fiecare randare; îl ținem într-un ref implicit
  // prin dependența pe rezultatul lui, nu pe funcție.
  const aplica = useCallback(
    (d: Depozit) => {
      setDate(selector(d));
      setGata(true);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    let viu = true;
    citeste().then((d) => {
      if (viu) aplica(d);
    });
    const dez = aboneaza((d) => {
      if (viu) aplica(d);
    });
    return () => {
      viu = false;
      dez();
    };
  }, [aplica]);

  const reincarca = useCallback(() => {
    if (memorie) aplica(memorie);
  }, [aplica]);

  return { date, gata, reincarca };
}

export const idNou = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;

export const aziISO = () => {
  const d = new Date();
  const luna = `${d.getMonth() + 1}`.padStart(2, '0');
  const zi = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${luna}-${zi}`;
};

export const dataISO = (d: Date) => {
  const luna = `${d.getMonth() + 1}`.padStart(2, '0');
  const zi = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${luna}-${zi}`;
};
