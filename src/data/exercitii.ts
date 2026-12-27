import brut from './exercitii.json';

export type Exercitiu = {
  id: string;
  nume: string;
  categorie: string;
  nivel: string;
  echipament: string;
  efort: string | null;
  mecanica: string | null;
  muschiPrimari: string[];
  muschiSecundari: string[];
  pasi: string[];
  poze: string[];
};

export const EXERCITII = brut as Exercitiu[];

const CDN = 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises';

export const urlPoza = (cale: string) => `${CDN}/${cale}`;

export const dupaId = (id: string) => EXERCITII.find((e) => e.id === id);

export const normalizeaza = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
