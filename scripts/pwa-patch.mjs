// Adaugă meta-tag-urile iOS și legătura către manifest în `dist/index.html`.
// Expo, cu output: 'single', ignoră `+html.tsx` și scrie un HTML minimal, deci
// injectăm noi ce lipsește ca aplicația să arate ca o aplicație nativă după
// „Add to Home Screen" pe iPhone. Rulează: node scripts/pwa-patch.mjs
import { readFileSync, writeFileSync } from 'node:fs';

// Citim baseUrl-ul configurat în Expo ca toate căile absolute să fie corecte
// indiferent unde e găzduită aplicația (GitHub Pages pe subpath vs. Netlify la
// rădăcină).
const config = JSON.parse(readFileSync('app.json', 'utf8'));
const BAZA = (config.expo?.experiments?.baseUrl ?? '').replace(/\/$/, '');
const p = (cale) => `${BAZA}${cale}`;

const cale = 'dist/index.html';
let html = readFileSync(cale, 'utf8');

const injectat = `
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="FORȚĂ">
  <link rel="apple-touch-icon" href="${p('/apple-touch-icon.png')}">
  <link rel="manifest" href="${p('/manifest.webmanifest')}">
  <style>
    /* Fără pinch-zoom și fără double-tap-zoom — aplicația nu e o pagină web. */
    html, body, #root { touch-action: manipulation; -webkit-text-size-adjust: 100%; }
    /* Safari iOS mărește automat la focus pe input cu font < 16px; forțăm 16+. */
    input, textarea, select { font-size: 16px; }
  </style>
  <script>
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('${p('/sw.js')}', { scope: '${BAZA || '/'}/' }).catch(function () {});
      });
    }
    // Blocăm gesturile de zoom chiar și acolo unde iOS ignoră user-scalable=no.
    document.addEventListener('gesturestart', function (e) { e.preventDefault(); });
    document.addEventListener('dblclick', function (e) { e.preventDefault(); }, { passive: false });
  </script>
`;

// Forțăm culoarea pentru bara de status să fie fundalul întunecat al aplicației,
// nu accentul verde — accentul rămâne în manifest pentru splash.
html = html.replace(
  /<meta name="theme-color"[^>]*>/,
  '<meta name="theme-color" content="#101113">',
);

// Viewport-ul implicit al Expo permite pinch-zoom. Îl înlocuim.
html = html.replace(
  /<meta name="viewport"[^>]*>/,
  '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">',
);

if (!html.includes('apple-mobile-web-app-capable')) {
  html = html.replace('</head>', `${injectat}</head>`);
}

writeFileSync(cale, html, 'utf8');
console.log('index.html modificat pentru PWA iOS');
