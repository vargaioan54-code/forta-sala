// Repară ghilimelele românești din textele afișate: „…" → „…”.
// Liniile de comentariu sunt lăsate neatinse. Rulează: node scripts/ghilimele.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const fisiere = [];
(function parcurge(dir) {
  for (const n of readdirSync(dir)) {
    const cale = join(dir, n);
    if (statSync(cale).isDirectory()) parcurge(cale);
    else if (/\.tsx?$/.test(n)) fisiere.push(cale);
  }
})('src');

let schimbate = 0;
for (const cale of fisiere) {
  const sursa = readFileSync(cale, 'utf8');
  const linii = sursa.split('\n');
  let atins = false;

  const iesire = linii.map((linie) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(linie)) return linie;
    const noua = linie.replace(/„([^„”"]*)"/g, '„$1”');
    if (noua !== linie) atins = true;
    return noua;
  });

  if (atins) {
    writeFileSync(cale, iesire.join('\n'), 'utf8');
    console.log('reparat', cale);
    schimbate++;
  }
}
console.log(`fisiere modificate: ${schimbate}`);
