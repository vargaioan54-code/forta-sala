import { writeFileSync } from 'node:fs';

const SURSA = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json';

const raspuns = await fetch(SURSA);
if (!raspuns.ok) throw new Error(`Descărcare eșuată: ${raspuns.status}`);
const brut = await raspuns.json();

const exercitii = brut
  .filter((e) => e.images?.length)
  .map((e) => ({
    id: e.id,
    nume: e.name,
    categorie: e.category,
    nivel: e.level,
    echipament: e.equipment ?? 'other',
    efort: e.force ?? null,
    mecanica: e.mechanic ?? null,
    muschiPrimari: e.primaryMuscles ?? [],
    muschiSecundari: e.secondaryMuscles ?? [],
    pasi: e.instructions ?? [],
    poze: e.images,
  }))
  .sort((a, b) => a.nume.localeCompare(b.nume));

writeFileSync(
  new URL('../src/data/exercitii.json', import.meta.url),
  JSON.stringify(exercitii),
);

console.log(`${exercitii.length} exerciții scrise în src/data/exercitii.json`);
