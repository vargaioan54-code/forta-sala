import { ScrollViewStyleReset } from 'expo-router/html';
import { PropsWithChildren } from 'react';

/**
 * Șablon HTML pentru build-ul web. Adaugă meta-tag-urile necesare ca aplicația
 * să arate și să se comporte ca o aplicație nativă atunci când e salvată pe
 * ecranul de pornire al iPhone-ului („Add to Home Screen").
 */
export default function Radacina({ children }: PropsWithChildren) {
  return (
    <html lang="ro">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
        />

        <title>FORȚĂ — asistent personal de sală</title>
        <meta
          name="description"
          content="Plan, antrenament și progres în română. Funcționează offline."
        />
        <meta name="theme-color" content="#101113" />

        {/* Safari iOS — rulare fullscreen după „Add to Home Screen". */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="FORȚĂ" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        <link rel="manifest" href="/manifest.webmanifest" />

        <ScrollViewStyleReset />

        {/* Fundalul din spatele notch-ului iOS atunci când e PWA. */}
        <style dangerouslySetInnerHTML={{ __html: stilInitial }} />

        {/* Înregistrare service worker pentru offline. */}
        <script dangerouslySetInnerHTML={{ __html: scriptSW }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

const stilInitial = `
html, body { background-color: #101113; }
body { overscroll-behavior-y: none; }
`;

const scriptSW = `
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').catch(function () {});
  });
}
`;
