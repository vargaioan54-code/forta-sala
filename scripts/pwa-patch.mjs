// Adaugă meta-tag-urile iOS și legătura către manifest în `dist/index.html`.
// Expo, cu output: 'single', ignoră `+html.tsx` și scrie un HTML minimal, deci
// injectăm noi ce lipsește ca aplicația să arate ca o aplicație nativă după
// „Add to Home Screen" pe iPhone. Rulează: node scripts/pwa-patch.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const cale = 'dist/index.html';
let html = readFileSync(cale, 'utf8');

const injectat = `
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="FORȚĂ">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/manifest.webmanifest">
  <script>
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('/sw.js').catch(function () {});
      });
    }
  </script>
`;

// Forțăm culoarea pentru bara de status să fie fundalul întunecat al aplicației,
// nu accentul verde — accentul rămâne în manifest pentru splash.
html = html.replace(
  /<meta name="theme-color"[^>]*>/,
  '<meta name="theme-color" content="#101113">',
);

if (!html.includes('apple-mobile-web-app-capable')) {
  html = html.replace('</head>', `${injectat}</head>`);
}

writeFileSync(cale, html, 'utf8');
console.log('index.html modificat pentru PWA iOS');
