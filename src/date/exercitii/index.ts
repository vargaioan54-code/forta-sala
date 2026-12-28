import { EchipamentId, Exercitiu, GrupaId, Nivel } from '../tipuri';
import { LOT1 } from './lot1';
import { LOT2 } from './lot2';
import { LOT3 } from './lot3';
import { LOT4 } from './lot4';

export const EXERCITII: Exercitiu[] = [...LOT1, ...LOT2, ...LOT3, ...LOT4];

const PE_ID = new Map(EXERCITII.map((e) => [e.id, e]));

export const dupaId = (id: string) => PE_ID.get(id);

export const dupaIduri = (iduri: string[]) =>
  iduri.map((id) => PE_ID.get(id)).filter((e): e is Exercitiu => e !== undefined);

const CDN = 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises';

export const urlPoza = (cale: string) => `${CDN}/${cale}`;

export const normalizeaza = (t: string) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

const INDEX = new Map(
  EXERCITII.map((e) => [
    e.id,
    normalizeaza([e.nume, e.grupa, ...e.muschiPrimari, e.echipament].join(' ')),
  ]),
);

export type Filtre = {
  cautare?: string;
  grupa?: GrupaId | null;
  echipament?: EchipamentId | null;
  nivel?: Nivel | null;
  doarFavorite?: boolean;
  favorite?: string[];
};

export function filtreaza(f: Filtre): Exercitiu[] {
  const termen = f.cautare ? normalizeaza(f.cautare.trim()) : '';
  const favorite = new Set(f.favorite ?? []);

  return EXERCITII.filter((e) => {
    if (f.doarFavorite && !favorite.has(e.id)) return false;
    if (f.grupa && e.grupa !== f.grupa && !e.muschiPrimari.includes(f.grupa)) return false;
    if (f.echipament && e.echipament !== f.echipament) return false;
    if (f.nivel && e.nivel !== f.nivel) return false;
    if (termen && !INDEX.get(e.id)?.includes(termen)) return false;
    return true;
  });
}

export function pentruGrupa(grupa: GrupaId): Exercitiu[] {
  return EXERCITII.filter((e) => e.grupa === grupa || e.muschiPrimari.includes(grupa));
}

/** Exerciții pe care le poate face cineva cu echipamentul disponibil. */
export function disponibile(echipamente: EchipamentId[]): Exercitiu[] {
  if (echipamente.length === 0) return EXERCITII;
  const set = new Set<EchipamentId>([...echipamente, 'corp', 'altele']);
  return EXERCITII.filter((e) => set.has(e.echipament));
}
