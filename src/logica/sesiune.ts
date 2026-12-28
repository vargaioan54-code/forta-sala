import { aziISO, idNou, scrie } from '@/date/depozit';
import { dupaId } from '@/date/exercitii';
import {
  Depozit,
  ExercitiuSesiune,
  Plan,
  RecordPersonal,
  Sesiune,
  SetEfectuat,
  Unitati,
  ZiPlan,
} from '@/date/tipuri';

import { notificaRecord } from './notificari';

/** Estimare Epley — folosită doar pentru a compara seturi de volume diferite. */
export const unuRM = (greutate: number, repetari: number) =>
  repetari <= 1 ? greutate : Math.round(greutate * (1 + repetari / 30));

export const volumSet = (s: SetEfectuat) => s.greutate * s.repetari;

export const volumSesiune = (s: Sesiune) =>
  s.exercitii.reduce(
    (t, e) => t + e.seturi.filter((x) => x.finalizat).reduce((v, x) => v + volumSet(x), 0),
    0,
  );

export const seturiFinalizate = (s: Sesiune) =>
  s.exercitii.reduce((t, e) => t + e.seturi.filter((x) => x.finalizat).length, 0);

export const repetariTotale = (s: Sesiune) =>
  s.exercitii.reduce(
    (t, e) => t + e.seturi.filter((x) => x.finalizat).reduce((r, x) => r + x.repetari, 0),
    0,
  );

export const toateSeturile = (s: Sesiune) => s.exercitii.flatMap((e) => e.seturi);

/** Ultima greutate folosită la un exercițiu, din sesiunile anterioare. */
export function ultimaGreutate(sesiuni: Sesiune[], exercitiuId: string): number | null {
  for (const s of [...sesiuni].reverse()) {
    const ex = s.exercitii.find((e) => e.exercitiuId === exercitiuId);
    const set = ex?.seturi.filter((x) => x.finalizat).at(-1);
    if (set) return set.greutate;
  }
  return null;
}

function seturiDin(serii: number, greutate: number, repetari: number): SetEfectuat[] {
  return Array.from({ length: serii }, (_, i) => ({
    id: idNou(),
    index: i + 1,
    greutate,
    repetari,
    finalizat: false,
    laOra: null,
  }));
}

/** Construiește o sesiune pornind de la o zi de plan, precompletând greutățile. */
export function sesiuneDinZi(plan: Plan, zi: ZiPlan, sesiuniAnterioare: Sesiune[]): Sesiune {
  const exercitii: ExercitiuSesiune[] = zi.exercitii.map((ep) => {
    const def = dupaId(ep.exercitiuId);
    const greutate =
      ultimaGreutate(sesiuniAnterioare, ep.exercitiuId) ?? ep.greutateSugerata ?? 0;
    return {
      id: idNou(),
      exercitiuId: ep.exercitiuId,
      nume: def?.nume ?? ep.exercitiuId,
      pauzaSec: ep.pauzaSec,
      notita: '',
      seturi: seturiDin(ep.serii, greutate, ep.repetari),
    };
  });

  return {
    id: idNou(),
    planId: plan.id,
    ziPlanId: zi.id,
    nume: zi.nume,
    data: aziISO(),
    inceputLa: new Date().toISOString(),
    terminatLa: null,
    durataSec: 0,
    pauzaTotalaSec: 0,
    pauzaDeLa: null,
    exercitii,
    dificultate: null,
    energie: null,
    notita: '',
    finalizata: false,
  };
}

/** Sesiune liberă, fără plan. */
export function sesiuneLibera(nume = 'Antrenament liber'): Sesiune {
  return {
    id: idNou(),
    planId: null,
    ziPlanId: null,
    nume,
    data: aziISO(),
    inceputLa: new Date().toISOString(),
    terminatLa: null,
    durataSec: 0,
    pauzaTotalaSec: 0,
    pauzaDeLa: null,
    exercitii: [],
    dificultate: null,
    energie: null,
    notita: '',
    finalizata: false,
  };
}

/**
 * Secundele de antrenament efectiv la momentul `acum`, scăzând pauzele.
 * Include și pauza aflată în desfășurare, ca să nu curgă cronometrul pe pauză.
 */
export function durataActiva(s: Sesiune, acum = Date.now()): number {
  const scurs = (acum - Date.parse(s.inceputLa)) / 1000;
  const pauzaCurenta = s.pauzaDeLa ? (acum - Date.parse(s.pauzaDeLa)) / 1000 : 0;
  return Math.max(0, Math.round(scurs - s.pauzaTotalaSec - pauzaCurenta));
}

/** Încheie pauza curentă, adunând-o la total. Fără efect dacă nu e pe pauză. */
export function inchidePauza(s: Sesiune, acum = Date.now()): Sesiune {
  if (!s.pauzaDeLa) return s;
  const adaugat = Math.max(0, Math.round((acum - Date.parse(s.pauzaDeLa)) / 1000));
  return { ...s, pauzaTotalaSec: s.pauzaTotalaSec + adaugat, pauzaDeLa: null };
}

/** Comută pauza, acumulând secundele la ieșirea din pauză. */
export function comutaPauza(s: Sesiune, acum = Date.now()): Sesiune {
  if (s.pauzaDeLa) return inchidePauza(s, acum);
  return { ...s, pauzaDeLa: new Date(acum).toISOString() };
}

export function exercitiuSesiuneNou(
  exercitiuId: string,
  serii = 3,
  repetari = 10,
  pauzaSec = 75,
  greutate = 0,
): ExercitiuSesiune {
  const def = dupaId(exercitiuId);
  return {
    id: idNou(),
    exercitiuId,
    nume: def?.nume ?? exercitiuId,
    pauzaSec,
    notita: '',
    seturi: seturiDin(serii, greutate, repetari),
  };
}

export const salveazaSesiuneActiva = (s: Sesiune | null) =>
  scrie((d) => ({ ...d, sesiuneActiva: s }));

/** Recalculează recordurile după o sesiune. Returnează doar recordurile NOI. */
export function recorduriNoi(
  existente: RecordPersonal[],
  sesiune: Sesiune,
): RecordPersonal[] {
  const peId = new Map(existente.map((r) => [r.exercitiuId, r]));
  const noi: RecordPersonal[] = [];

  for (const ex of sesiune.exercitii) {
    const finalizate = ex.seturi.filter((s) => s.finalizat && s.greutate > 0);
    if (finalizate.length === 0) continue;

    const cel = finalizate.reduce((a, b) =>
      unuRM(b.greutate, b.repetari) > unuRM(a.greutate, a.repetari) ? b : a,
    );
    const scor = unuRM(cel.greutate, cel.repetari);
    const vechi = peId.get(ex.exercitiuId);

    if (!vechi || scor > vechi.volum1RM) {
      noi.push({
        exercitiuId: ex.exercitiuId,
        nume: ex.nume,
        greutate: cel.greutate,
        repetari: cel.repetari,
        volum1RM: scor,
        data: sesiune.data,
        sesiuneId: sesiune.id,
      });
    }
  }
  return noi;
}

/** Închide sesiunea activă, o mută în istoric și actualizează recordurile. */
export async function finalizeazaSesiune(
  sesiune: Sesiune,
  evaluare: { dificultate: number | null; energie: number | null; notita: string },
): Promise<{ sesiune: Sesiune; recorduri: RecordPersonal[] }> {
  const acum = Date.now();
  const terminatLa = new Date(acum).toISOString();
  // Dacă se finalizează direct din pauză, închidem pauza ca să intre în total.
  const inchisa = inchidePauza(sesiune, acum);
  const durataSec = durataActiva(inchisa, acum);

  // păstrăm doar exercițiile care au cel puțin un set bifat
  const exercitii = sesiune.exercitii
    .map((e) => ({ ...e, seturi: e.seturi.filter((s) => s.finalizat) }))
    .filter((e) => e.seturi.length > 0);

  const finala: Sesiune = {
    ...inchisa,
    exercitii,
    terminatLa,
    durataSec,
    finalizata: true,
    ...evaluare,
  };

  let recorduri: RecordPersonal[] = [];
  let unitati: Unitati = 'kg';

  await scrie((d: Depozit) => {
    unitati = d.preferinte.unitati;
    recorduri = recorduriNoi(d.recorduri, finala);
    const pastrate = d.recorduri.filter(
      (r) => !recorduri.some((n) => n.exercitiuId === r.exercitiuId),
    );
    return {
      ...d,
      sesiuneActiva: null,
      sesiuni: [...d.sesiuni, finala],
      recorduri: [...pastrate, ...recorduri],
    };
  });

  for (const r of recorduri) {
    void notificaRecord(r.nume, r.greutate, r.repetari, unitati);
  }

  return { sesiune: finala, recorduri };
}

export function renuntaLaSesiune() {
  return scrie((d) => ({ ...d, sesiuneActiva: null }));
}

export const formatDurata = (sec: number) => {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  if (m >= 60) return `${Math.floor(m / 60)}h ${m % 60}m`;
  return `${m}:${`${s}`.padStart(2, '0')}`;
};

export const formatMinute = (sec: number) => {
  const m = Math.round(sec / 60);
  return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}min` : `${m} min`;
};
