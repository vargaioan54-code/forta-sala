export type Nivel = 'incepator' | 'intermediar' | 'avansat';

export type Obiectiv = 'masa' | 'forta' | 'conditie' | 'mentinere' | 'mobilitate';

export type Unitati = 'kg' | 'lbs';

export type GrupaId =
  | 'piept'
  | 'spate'
  | 'umeri'
  | 'biceps'
  | 'triceps'
  | 'antebrate'
  | 'abdomen'
  | 'trapez'
  | 'lombari'
  | 'fesieri'
  | 'cvadricepsi'
  | 'femurali'
  | 'gambe'
  | 'cardio'
  | 'mobilitate'
  | 'incalzire';

export type EchipamentId =
  | 'bara'
  | 'gantere'
  | 'aparat'
  | 'cablu'
  | 'kettlebell'
  | 'banda'
  | 'corp'
  | 'bancă'
  | 'bara-fixa'
  | 'minge'
  | 'rola'
  | 'altele';

/** Un exercițiu din bibliotecă. Static, nu se modifică de utilizator. */
export type Exercitiu = {
  id: string;
  nume: string;
  grupa: GrupaId;
  muschiPrimari: GrupaId[];
  muschiSecundari: GrupaId[];
  echipament: EchipamentId;
  nivel: Nivel;
  mecanica: 'compus' | 'izolare';
  /** [pozițieInițială, pozițieFinală] — căi relative în free-exercise-db */
  poze: string[];
  pozitieInitiala: string;
  pozitieFinala: string;
  pasi: string[];
  tehnica: string;
  respiratie: string;
  greseli: string[];
  siguranta: string;
  alternative: string[];
};

export type ProfilUtilizator = {
  nume: string;
  varsta: number | null;
  inaltimeCm: number | null;
  greutateKg: number | null;
  nivel: Nivel;
  obiectiv: Obiectiv;
  zilePeSaptamana: number;
  minutePeSesiune: number;
  echipamente: EchipamentId[];
  limitari: string;
  creatLa: string;
};

export type Preferinte = {
  unitati: Unitati;
  temaIntunecata: boolean;
  pauzaImplicitaSec: number;
  vibratieLaPauza: boolean;
  notificari: {
    reamintireAntrenament: boolean;
    reamintirePauza: boolean;
    finalCronometru: boolean;
    actualizarePlan: boolean;
    recordPersonal: boolean;
    recuperare: boolean;
  };
  oraReamintire: string;
};

/** Un exercițiu așa cum e configurat într-o zi de plan. */
export type ExercitiuPlan = {
  id: string;
  exercitiuId: string;
  serii: number;
  repetari: number;
  pauzaSec: number;
  greutateSugerata: number | null;
  notita: string;
};

export type ZiPlan = {
  id: string;
  /** 1 = luni ... 7 = duminică */
  ziSaptamanii: number;
  nume: string;
  odihna: boolean;
  exercitii: ExercitiuPlan[];
};

export type TipPlan = 'full-body' | 'upper-lower' | 'ppl' | 'grupe' | 'personalizat';

export type Plan = {
  id: string;
  nume: string;
  tip: TipPlan;
  descriere: string;
  activ: boolean;
  generat: boolean;
  zile: ZiPlan[];
  creatLa: string;
  modificatLa: string;
};

export type SetEfectuat = {
  id: string;
  index: number;
  greutate: number;
  repetari: number;
  finalizat: boolean;
  laOra: string | null;
};

export type ExercitiuSesiune = {
  id: string;
  exercitiuId: string;
  nume: string;
  pauzaSec: number;
  notita: string;
  seturi: SetEfectuat[];
};

export type Sesiune = {
  id: string;
  planId: string | null;
  ziPlanId: string | null;
  nume: string;
  data: string;
  inceputLa: string;
  terminatLa: string | null;
  /** Timp efectiv de antrenament, fără intervalele de pauză. */
  durataSec: number;
  /** Total secunde petrecute pe pauză, în pauzele deja încheiate. */
  pauzaTotalaSec: number;
  /** Momentul în care a început pauza curentă, sau null dacă nu e pe pauză. */
  pauzaDeLa: string | null;
  exercitii: ExercitiuSesiune[];
  dificultate: number | null;
  energie: number | null;
  notita: string;
  finalizata: boolean;
};

export type RecordPersonal = {
  exercitiuId: string;
  nume: string;
  greutate: number;
  repetari: number;
  volum1RM: number;
  data: string;
  sesiuneId: string;
};

export type Masuratoare = {
  id: string;
  data: string;
  greutateKg: number | null;
  piept: number | null;
  talie: number | null;
  solduri: number | null;
  bratStang: number | null;
  bratDrept: number | null;
  coapsa: number | null;
  gamba: number | null;
};

export type PozaProgres = {
  id: string;
  data: string;
  uri: string;
  notita: string;
};

export type Depozit = {
  versiune: number;
  profil: ProfilUtilizator | null;
  preferinte: Preferinte;
  favorite: string[];
  planuri: Plan[];
  sesiuni: Sesiune[];
  recorduri: RecordPersonal[];
  masuratori: Masuratoare[];
  poze: PozaProgres[];
  /** Sesiunea în desfășurare — supraviețuiește închiderii aplicației. */
  sesiuneActiva: Sesiune | null;
};

export const PREFERINTE_IMPLICITE: Preferinte = {
  unitati: 'kg',
  temaIntunecata: true,
  pauzaImplicitaSec: 75,
  vibratieLaPauza: true,
  notificari: {
    reamintireAntrenament: true,
    reamintirePauza: true,
    finalCronometru: true,
    actualizarePlan: true,
    recordPersonal: true,
    recuperare: false,
  },
  oraReamintire: '18:00',
};

export const DEPOZIT_GOL: Depozit = {
  versiune: 2,
  profil: null,
  preferinte: PREFERINTE_IMPLICITE,
  favorite: [],
  planuri: [],
  sesiuni: [],
  recorduri: [],
  masuratori: [],
  poze: [],
  sesiuneActiva: null,
};
