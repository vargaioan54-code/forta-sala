// Verifică pe CDN fiecare poză din bibliotecă. Rulează: node scripts/verifica-poze.mjs
import { readFileSync, readdirSync } from 'node:fs';

const CDN = 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises';
const dir = new URL('../src/date/exercitii/', import.meta.url);

const poze = [];
for (const f of readdirSync(dir).filter((n) => /^lot\d\.ts$/.test(n))) {
  const sursa = readFileSync(new URL(f, dir), 'utf8');
  for (const m of sursa.matchAll(/id:\s*'([^']+)'[\s\S]*?poze:\s*\[([^\]]+)\]/g)) {
    for (const p of m[2].matchAll(/'([^']+)'/g)) poze.push({ id: m[1], cale: p[1] });
  }
}

const lipsa = [];
let n = 0;
for (let i = 0; i < poze.length; i += 20) {
  await Promise.all(
    poze.slice(i, i + 20).map(async (p) => {
      const r = await fetch(`${CDN}/${p.cale}`, { method: 'HEAD' });
      n++;
      if (!r.ok) lipsa.push({ ...p, status: r.status });
    }),
  );
}

console.log(`verificate: ${n}`);
console.log(`lipsa: ${lipsa.length}`);
for (const l of lipsa) console.log(`  ${l.status}  ${l.id}  ${l.cale}`);
