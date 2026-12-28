import { idNou } from '@/date/depozit';
import { disponibile, dupaId } from '@/date/exercitii';
import {
  Exercitiu,
  ExercitiuPlan,
  GrupaId,
  Nivel,
  Obiectiv,
  Plan,
  ProfilUtilizator,
  TipPlan,
  ZiPlan,
} from '@/date/tipuri';

/** Serii / repetări / pauză, în funcție de obiectiv. */
const PRESCRIPTIE: Record<
  Obiectiv,
  { serii: number; repetari: number; pauzaSec: number; seriiIzolare: number }
> = {
  forta: { serii: 5, repetari: 5, pauzaSec: 180, seriiIzolare: 3 },
  masa: { serii: 4, repetari: 10, pauzaSec: 90, seriiIzolare: 3 },
  conditie: { serii: 3, repetari: 15, pauzaSec: 45, seriiIzolare: 3 },
  mentinere: { serii: 3, repetari: 12, pauzaSec: 75, seriiIzolare: 3 },
  mobilitate: { serii: 2, repetari: 12, pauzaSec: 30, seriiIzolare: 2 },
};

const NIVEL_MAXIM: Record<Nivel, Nivel[]> = {
  incepator: ['incepator'],
  intermediar: ['incepator', 'intermediar'],
  avansat: ['incepator', 'intermediar', 'avansat'],
};

type Tipar = { nume: string; grupe: GrupaId[] };

/** Structura săptămânii în funcție de câte zile are omul la dispoziție. */
function tipare(zile: number): { tip: TipPlan; zile: Tipar[] } {
  if (zile <= 2) {
    return {
      tip: 'full-body',
      zile: Array.from({ length: Math.max(1, zile) }, (_, i) => ({
        nume: `Full body ${String.fromCharCode(65 + i)}`,
        grupe: ['cvadricepsi', 'piept', 'spate', 'umeri', 'abdomen'] as GrupaId[],
      })),
    };
  }
  if (zile === 3) {
    return {
      tip: 'full-body',
      zile: [
        { nume: 'Full body A', grupe: ['cvadricepsi', 'piept', 'spate', 'umeri', 'abdomen'] },
        { nume: 'Full body B', grupe: ['femurali', 'spate', 'piept', 'triceps', 'abdomen'] },
        { nume: 'Full body C', grupe: ['fesieri', 'umeri', 'spate', 'biceps', 'abdomen'] },
      ],
    };
  }
  if (zile === 4) {
    return {
      tip: 'upper-lower',
      zile: [
        { nume: 'Trunchi superior A', grupe: ['piept', 'spate', 'umeri', 'triceps'] },
        { nume: 'Trunchi inferior A', grupe: ['cvadricepsi', 'femurali', 'fesieri', 'gambe'] },
        { nume: 'Trunchi superior B', grupe: ['spate', 'umeri', 'biceps', 'trapez'] },
        { nume: 'Trunchi inferior B', grupe: ['femurali', 'cvadricepsi', 'fesieri', 'abdomen'] },
      ],
    };
  }
  const ppl: Tipar[] = [
    { nume: 'Împins (piept, umeri, triceps)', grupe: ['piept', 'umeri', 'triceps'] },
    { nume: 'Tras (spate, biceps)', grupe: ['spate', 'biceps', 'trapez'] },
    { nume: 'Picioare', grupe: ['cvadricepsi', 'femurali', 'fesieri', 'gambe'] },
  ];
  return { tip: 'ppl', zile: Array.from({ length: zile }, (_, i) => ppl[i % 3]) };
}

/** Câte exerciții încap în timpul disponibil. */
function cateExercitii(minute: number, serii: number, pauzaSec: number, nivel: Nivel) {
  const secPeExercitiu = serii * (pauzaSec + 40) + 60;
  const dinTimp = Math.floor((minute * 60) / secPeExercitiu);
  const maxNivel = nivel === 'incepator' ? 5 : nivel === 'intermediar' ? 6 : 8;
  return Math.max(3, Math.min(maxNivel, dinTimp));
}

/** Alege exercițiile pentru o zi: compuse întâi, apoi izolare, fără duplicate. */
function alegePentruZi(
  grupe: GrupaId[],
  bazin: Exercitiu[],
  cate: number,
  folosite: Set<string>,
): Exercitiu[] {
  const ales: Exercitiu[] = [];

  const candidati = (g: GrupaId, mecanica: 'compus' | 'izolare') =>
    bazin.filter(
      (e) =>
        !folosite.has(e.id) &&
        !ales.some((a) => a.id === e.id) &&
        e.mecanica === mecanica &&
        (e.grupa === g || e.muschiPrimari.includes(g)),
    );

  // un compus per grupă, în ordinea priorității
  for (const g of grupe) {
    if (ales.length >= cate) break;
    const c = candidati(g, 'compus')[0] ?? candidati(g, 'izolare')[0];
    if (c) ales.push(c);
  }

  // completează cu izolare pentru grupele deja atinse
  let i = 0;
  while (ales.length < cate && i < grupe.length * 3) {
    const g = grupe[i % grupe.length];
    const c = candidati(g, 'izolare')[0] ?? candidati(g, 'compus')[0];
    if (c) ales.push(c);
    i++;
  }

  for (const e of ales) folosite.add(e.id);
  return ales;
}

/** Repartizează N antrenamente în săptămână cu pauze cât mai egale. */
function zileSaptamanii(n: number): number[] {
  const tabel: Record<number, number[]> = {
    1: [3],
    2: [1, 4],
    3: [1, 3, 5],
    4: [1, 2, 4, 5],
    5: [1, 2, 3, 5, 6],
    6: [1, 2, 3, 4, 5, 6],
    7: [1, 2, 3, 4, 5, 6, 7],
  };
  return tabel[Math.max(1, Math.min(7, n))];
}

export function genereazaPlan(profil: ProfilUtilizator): Plan {
  const p = PRESCRIPTIE[profil.obiectiv];
  const niveluriOk = NIVEL_MAXIM[profil.nivel];

  const bazin = disponibile(profil.echipamente).filter(
    (e) =>
      niveluriOk.includes(e.nivel) &&
      !['cardio', 'mobilitate', 'incalzire'].includes(e.grupa),
  );

  const { tip, zile: tiparZile } = tipare(profil.zilePeSaptamana);
  const cate = cateExercitii(profil.minutePeSesiune, p.serii, p.pauzaSec, profil.nivel);
  const zileAlocate = zileSaptamanii(profil.zilePeSaptamana);

  const zile: ZiPlan[] = [];
  const folositeGlobal = new Set<string>();

  for (let i = 0; i < tiparZile.length; i++) {
    const tipar = tiparZile[i];
    // reutilizăm exercițiile după un ciclu complet, altfel rămânem fără
    if (i > 0 && i % 3 === 0) folositeGlobal.clear();

    const alese = alegePentruZi(tipar.grupe, bazin, cate, folositeGlobal);

    const exercitii: ExercitiuPlan[] = alese.map((e) => ({
      id: idNou(),
      exercitiuId: e.id,
      serii: e.mecanica === 'compus' ? p.serii : p.seriiIzolare,
      repetari: e.mecanica === 'compus' ? p.repetari : p.repetari + 2,
      pauzaSec: e.mecanica === 'compus' ? p.pauzaSec : Math.round(p.pauzaSec * 0.7),
      greutateSugerata: null,
      notita: '',
    }));

    zile.push({
      id: idNou(),
      ziSaptamanii: zileAlocate[i],
      nume: tipar.nume,
      odihna: false,
      exercitii,
    });
  }

  // zilele rămase sunt odihnă
  for (let zi = 1; zi <= 7; zi++) {
    if (zile.some((z) => z.ziSaptamanii === zi)) continue;
    zile.push({ id: idNou(), ziSaptamanii: zi, nume: 'Odihnă', odihna: true, exercitii: [] });
  }
  zile.sort((a, b) => a.ziSaptamanii - b.ziSaptamanii);

  const acum = new Date().toISOString();
  return {
    id: idNou(),
    nume: numePlan(tip, profil),
    tip,
    descriere: `${profil.zilePeSaptamana} zile pe săptămână · ${profil.minutePeSesiune} min · ${cate} exerciții pe antrenament`,
    activ: true,
    generat: true,
    zile,
    creatLa: acum,
    modificatLa: acum,
  };
}

function numePlan(tip: TipPlan, profil: ProfilUtilizator) {
  const etichetaTip =
    tip === 'ppl'
      ? 'Push / Pull / Legs'
      : tip === 'upper-lower'
        ? 'Upper / Lower'
        : tip === 'full-body'
          ? 'Full Body'
          : 'Personalizat';
  const etichetaObiectiv: Record<Obiectiv, string> = {
    masa: 'masă musculară',
    forta: 'forță',
    conditie: 'condiție fizică',
    mentinere: 'menținere',
    mobilitate: 'mobilitate',
  };
  return `${etichetaTip} · ${etichetaObiectiv[profil.obiectiv]}`;
}

export function planGol(nume: string, tip: TipPlan = 'personalizat'): Plan {
  const acum = new Date().toISOString();
  return {
    id: idNou(),
    nume,
    tip,
    descriere: '',
    activ: false,
    generat: false,
    zile: Array.from({ length: 7 }, (_, i) => ({
      id: idNou(),
      ziSaptamanii: i + 1,
      nume: 'Odihnă',
      odihna: true,
      exercitii: [],
    })),
    creatLa: acum,
    modificatLa: acum,
  };
}

export function duplicaPlan(plan: Plan): Plan {
  const acum = new Date().toISOString();
  return {
    ...plan,
    id: idNou(),
    nume: `${plan.nume} (copie)`,
    activ: false,
    creatLa: acum,
    modificatLa: acum,
    zile: plan.zile.map((z) => ({
      ...z,
      id: idNou(),
      exercitii: z.exercitii.map((e) => ({ ...e, id: idNou() })),
    })),
  };
}

export const durataEstimataMin = (zi: ZiPlan) =>
  Math.round(
    zi.exercitii.reduce((t, e) => t + e.serii * (e.pauzaSec + 40) + 60, 0) / 60,
  );

export function grupeDinZi(zi: ZiPlan): GrupaId[] {
  const set = new Set<GrupaId>();
  for (const ep of zi.exercitii) {
    const e = dupaId(ep.exercitiuId);
    if (e) set.add(e.grupa);
  }
  return [...set];
}

export function numeZi(zi: ZiPlan): string {
  if (zi.odihna) return 'Odihnă';
  if (zi.nume && zi.nume !== 'Odihnă') return zi.nume;
  const grupe = grupeDinZi(zi);
  return grupe.length ? grupe.join(', ') : 'Antrenament';
}
