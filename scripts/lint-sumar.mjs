// Rezumat compact al raportului ESLint JSON. Rulează:
//   npx eslint src --format json > lint.json && node scripts/lint-sumar.mjs lint.json
import { readFileSync } from 'node:fs';

const raport = JSON.parse(readFileSync(process.argv[2], 'utf8'));
let erori = 0;
let atentionari = 0;

for (const fisier of raport) {
  const cale = fisier.filePath.split(/sala-app[\\/]/).pop();
  for (const m of fisier.messages) {
    if (m.severity === 2) erori++;
    else atentionari++;
    console.log(
      `${m.severity === 2 ? 'ERR ' : 'warn'} ${cale}:${m.line}:${m.column}  ${m.ruleId}`,
    );
  }
}

console.log(`\nerori: ${erori}  atentionari: ${atentionari}`);
