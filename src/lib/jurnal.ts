import Store from '@react-native-async-storage/async-storage';

export type SetAntrenament = {
  id: string;
  exercitiuId: string;
  nume: string;
  data: string;
  greutate: number;
  repetari: number;
};

const CHEIE = 'jurnal.seturi.v1';

let cache: SetAntrenament[] | null = null;

const scrie = async (seturi: SetAntrenament[]) => {
  cache = seturi;
  await Store.setItem(CHEIE, JSON.stringify(seturi));
};

export const aziISO = () => new Date().toISOString().slice(0, 10);

export const toateSeturile = async (): Promise<SetAntrenament[]> => {
  if (cache) return cache;
  const brut = await Store.getItem(CHEIE);
  cache = brut ? (JSON.parse(brut) as SetAntrenament[]) : [];
  return cache;
};

export const adaugaSet = async (
  intrare: Omit<SetAntrenament, 'id' | 'data'> & { data?: string },
) => {
  const seturi = await toateSeturile();
  const nou: SetAntrenament = {
    ...intrare,
    data: intrare.data ?? aziISO(),
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  };
  await scrie([...seturi, nou]);
  return nou;
};

export const stergeSet = async (id: string) => {
  const seturi = await toateSeturile();
  await scrie(seturi.filter((s) => s.id !== id));
};

export const seturiPeZi = async (data: string) =>
  (await toateSeturile()).filter((s) => s.data === data);

export const seturiPentru = async (exercitiuId: string) =>
  (await toateSeturile()).filter((s) => s.exercitiuId === exercitiuId);

export const volum = (seturi: SetAntrenament[]) =>
  seturi.reduce((t, s) => t + s.greutate * s.repetari, 0);

export const record = (seturi: SetAntrenament[]) =>
  seturi.reduce((max, s) => (s.greutate > max ? s.greutate : max), 0);

export const grupatPeZi = (seturi: SetAntrenament[]) => {
  const harta = new Map<string, SetAntrenament[]>();
  for (const s of seturi) {
    const lista = harta.get(s.data);
    if (lista) lista.push(s);
    else harta.set(s.data, [s]);
  }
  return [...harta.entries()].sort((a, b) => b[0].localeCompare(a[0]));
};
