// Regenerează `dist/manifest.webmanifest` cu căi corecte pentru `baseUrl`-ul
// configurat în app.json. Rulat după `expo export`.
import { readFileSync, writeFileSync } from 'node:fs';

const config = JSON.parse(readFileSync('app.json', 'utf8'));
const BAZA = (config.expo?.experiments?.baseUrl ?? '').replace(/\/$/, '');
const p = (cale) => `${BAZA}${cale}`;

const manifest = {
  name: 'FORȚĂ — asistent personal de sală',
  short_name: 'FORȚĂ',
  description: 'Plan, antrenament și progres în română. Funcționează offline.',
  start_url: `${BAZA || ''}/`,
  scope: `${BAZA || ''}/`,
  display: 'standalone',
  orientation: 'portrait',
  lang: 'ro',
  dir: 'ltr',
  background_color: '#101113',
  theme_color: '#101113',
  categories: ['health', 'fitness', 'lifestyle'],
  icons: [
    { src: p('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png', purpose: 'any' },
    { src: p('/icon-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: p('/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
  ],
};

writeFileSync('dist/manifest.webmanifest', JSON.stringify(manifest, null, 2) + '\n', 'utf8');
console.log(`manifest.webmanifest regenerat (baseUrl: ${BAZA || '/'})`);
