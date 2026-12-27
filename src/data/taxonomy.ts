export const MUSCHI: Record<string, string> = {
  abdominals: 'Abdomen',
  abductors: 'Abductori',
  adductors: 'Adductori',
  biceps: 'Biceps',
  calves: 'Gambe',
  chest: 'Piept',
  forearms: 'Antebrațe',
  glutes: 'Fesieri',
  hamstrings: 'Ischiogambieri',
  lats: 'Dorsali',
  'lower back': 'Lombari',
  'middle back': 'Spate mijlociu',
  neck: 'Gât',
  quadriceps: 'Cvadriceps',
  shoulders: 'Umeri',
  traps: 'Trapez',
  triceps: 'Triceps',
};

export const ECHIPAMENT: Record<string, string> = {
  'body only': 'Greutatea corpului',
  bands: 'Benzi elastice',
  barbell: 'Bară',
  cable: 'Scripete',
  dumbbell: 'Gantere',
  'e-z curl bar': 'Bară Z',
  'exercise ball': 'Minge de fitness',
  'foam roll': 'Rolă de masaj',
  kettlebells: 'Kettlebell',
  machine: 'Aparat',
  'medicine ball': 'Minge medicinală',
  other: 'Altele',
};

export const CATEGORII: Record<string, string> = {
  cardio: 'Cardio',
  'olympic weightlifting': 'Haltere olimpice',
  plyometrics: 'Pliometrie',
  powerlifting: 'Powerlifting',
  strength: 'Forță',
  stretching: 'Întindere',
  strongman: 'Strongman',
};

export const NIVEL: Record<string, string> = {
  beginner: 'Începător',
  intermediate: 'Intermediar',
  expert: 'Avansat',
};

export const EFORT: Record<string, string> = {
  pull: 'Tragere',
  push: 'Împingere',
  static: 'Static',
};

export const MECANICA: Record<string, string> = {
  compound: 'Compus',
  isolation: 'Izolare',
};

export const GRUPE: { id: string; nume: string; muschi: string[] }[] = [
  { id: 'piept', nume: 'Piept', muschi: ['chest'] },
  { id: 'spate', nume: 'Spate', muschi: ['lats', 'middle back', 'lower back', 'traps'] },
  { id: 'umeri', nume: 'Umeri', muschi: ['shoulders', 'neck'] },
  { id: 'brate', nume: 'Brațe', muschi: ['biceps', 'triceps', 'forearms'] },
  { id: 'picioare', nume: 'Picioare', muschi: ['quadriceps', 'hamstrings', 'glutes', 'calves', 'adductors', 'abductors'] },
  { id: 'abdomen', nume: 'Abdomen', muschi: ['abdominals'] },
];

export const ro = (dict: Record<string, string>, key?: string | null) =>
  (key && dict[key]) || key || '';
