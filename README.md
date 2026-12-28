# FORȚĂ — asistent personal de sală

Aplicație mobilă de antrenament în limba română. Plan propriu, bibliotecă de
exerciții documentate, antrenament live cu cronometru de pauză, statistici
calculate din date reale și un antrenor care răspunde la întrebări. Funcționează
complet offline — toate datele stau pe telefon.

Android și iOS, via Expo. Temă întunecată, accent `#B8F525`.

---

## Pornire rapidă

```bash
npm install
npm start
```

Apoi din meniul Expo: `a` pentru Android, `i` pentru iOS, `w` pentru browser.
Pe telefon fizic, scanează codul QR cu aplicația **Expo Go**.

Comenzi disponibile:

| Comandă | Ce face |
|---|---|
| `npm start` | pornește serverul de dezvoltare Expo |
| `npm run android` | pornește direct pe emulator/telefon Android |
| `npm run ios` | pornește direct pe simulator iOS (doar macOS) |
| `npm run web` | pornește în browser la `http://localhost:8081` |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | verificare de tipuri |
| `node scripts/verifica-poze.mjs` | verifică pe CDN toate pozele din bibliotecă |

> Pe rețelele care rezolvă jsDelivr pe IPv6, scripturile care fac `fetch`
> trebuie rulate cu `node --dns-result-order=ipv4first`, altfel conexiunea
> expiră.

---

## Configurare

Nu e nevoie de nicio variabilă de mediu pentru a folosi aplicația. Toate
funcționalitățile — plan, antrenament, istoric, statistici, hartă musculară,
antrenorul — merg fără cont, fără server și fără internet.

**Opțional**, pentru răspunsuri de antrenor generate de un model de limbaj în
loc de motorul local, creează `.env.local`:

```
EXPO_PUBLIC_ANTHROPIC_API_KEY=sk-ant-...
```

Fără această cheie, ecranul Antrenor folosește motorul local din
`src/logica/antrenor.ts`, care răspunde din datele reale ale utilizatorului
(istoric, recorduri, volum, frecvență). Nu există nicio funcționalitate blocată
în spatele cheii și **niciun serviciu plătit nu este apelat implicit**.

Nu pune chei în `app.json` — orice variabilă `EXPO_PUBLIC_*` ajunge în pachetul
compilat, deci cheia e vizibilă oricui despachetează APK-ul. Pentru distribuție
publică, apelul ar trebui mutat în spatele unui server propriu.

---

## Arhitectură

```
src/
  app/                  ecrane (expo-router, rutare pe fișiere)
    (tabs)/             cele 4 taburi: index, plan, exercitii, progres
      _layout.tsx       bara de navigație de jos
    antrenament.tsx     antrenament live
    rezumat/[id].tsx    rezumat după finalizare
    plan/[id].tsx       editor de plan
    exercitiu/[id].tsx  fișa unui exercițiu
    harta.tsx           hartă musculară
    antrenor.tsx        antrenor (local sau AI)
    profil.tsx          profil, preferințe, export date
    onboarding.tsx      configurare la prima pornire
    istoric.tsx  recorduri.tsx  masuratori.tsx
  date/
    depozit.ts          persistență (singurul loc care atinge storage-ul)
    tipuri.ts           tipurile de date + valorile implicite
    taxonomie.ts        grupe, echipamente, niveluri, formatare de date
    exercitii/          biblioteca: index.ts + lot1..lot4.ts
  logica/
    plan.ts             generare și manipulare de planuri
    sesiune.ts          ciclul de viață al unui antrenament
    statistici.ts       agregări pentru ecranul Progres
    unitati.ts          conversii kg/lbs și formatare
    notificari.ts       programare notificări locale
    antrenor.ts         motor local de răspunsuri + apel AI opțional
  ui/                   componente reutilizabile, hartă corp, grafice
  tema/                 culori, spațieri, raze, stiluri de text
```

### Date și persistență

Tot accesul la date trece prin `src/date/depozit.ts`. Nimic altceva din
aplicație nu știe unde sau cum sunt stocate datele.

- Backend: `@react-native-async-storage/async-storage`, o singură cheie
  (`forta.depozit`) care ține întregul document `Depozit`.
- Versionare: câmpul `versiune` plus o hartă `migratii`, astfel încât un
  document vechi să poată fi adus la zi la citire.
- Scriere: `scrie(transforma)` primește o funcție pură `Depozit => Depozit` și
  returnează documentul nou. Nu există mutații pe loc.
- Citire în componente: `useDepozit(selector)` → `{ date, gata, reincarca }`.
  Ecranele care trebuie să se împrospăteze la revenire folosesc
  `useFocusEffect(useCallback(() => reincarca(), [reincarca]))`.

Forma datelor (`src/date/tipuri.ts`) urmează o schemă normalizată: `profil`,
`preferinte`, `favorite`, `planuri` (cu `zile` → `exercitii`), `sesiuni` (cu
`exercitii` → `seturi`), `recorduri`, `masuratori`, `poze` și `sesiuneActiva`.

> **Abatere de la specificație:** cerința inițială menționa SQLite.
> Implementarea folosește AsyncStorage. Motivul și planul de migrare sunt în
> [PROGRESS.md](PROGRESS.md).

### Unități de măsură

Greutățile sunt **întotdeauna stocate în kilograme**. Conversia se face doar la
afișare și la citirea câmpurilor de intrare (`src/logica/unitati.ts`). Astfel
istoricul rămâne comparabil când utilizatorul schimbă între kg și lbs din
Profil. `LB_PE_KG = 2.2046226218`.

### Biblioteca de exerciții

155 de exerciții în 16 grupe musculare, fiecare cu poziție inițială și finală,
mușchi primari și secundari, echipament, nivel, pași de execuție, tehnică,
respirație, greșeli frecvente, siguranță și alternative.

Pozele vin de la [free-exercise-db](https://github.com/yuhonas/free-exercise-db)
(domeniu public), servite prin jsDelivr. Nu sunt incluse în pachet; se încarcă
la cerere și se păstrează în cache pe disc (`expo-image`, `cachePolicy="disk"`).
`scripts/verifica-poze.mjs` validează toate cele 310 de adrese.

### Limba română în interfață

Două reguli sunt centralizate, pentru că se greșesc ușor:

- **Numerale:** „5 antrenamente” dar „21 de antrenamente”. Particula „de” apare
  doar când ultimele două cifre sunt 0 sau între 20 și 99 — vezi `plural()` din
  `src/logica/statistici.ts`.
- **Numere:** virgulă la zecimale, punct la mii (`82,5 kg`, `5.512 lb`) —
  `formatZecimal()` și `formatNumar()`.

---

## Compilare pentru telefon

### Android — APK sau AAB

```bash
npm install -g eas-cli
eas login
eas build:configure
```

APK instalabil direct (recomandat pentru test pe telefonul propriu):

```bash
eas build --platform android --profile preview
```

AAB pentru Google Play:

```bash
eas build --platform android --profile production
```

Build-ul rulează în cloud; la final primești un link de descărcare. Contul
gratuit Expo include un număr limitat de build-uri pe lună.

Pentru compilare locală, fără cloud (necesită Android SDK și Java 17):

```bash
npx expo prebuild --platform android
cd android && ./gradlew assembleRelease
```

APK-ul rezultă în `android/app/build/outputs/apk/release/`.

Identificatorul aplicației este `ro.ioanvarga.sala` (`app.json` →
`android.package`). Schimbă-l dacă publici sub alt cont.

### iOS

```bash
eas build --platform ios --profile production
```

Necesită un cont Apple Developer plătit. Compilarea locală pentru iOS merge doar
pe macOS cu Xcode instalat.

### Publicare în Google Play

1. Cont Google Play Console (taxă unică de înregistrare).
2. Creează aplicația, completează fișa magazinului: nume, descriere scurtă și
   lungă, pictogramă 512×512, imagine de prezentare 1024×500, minimum 2
   capturi de ecran per format.
3. Completează chestionarul de confidențialitate. **Aplicația nu colectează și
   nu trimite date** — toate informațiile rămân pe dispozitiv. Dacă activezi
   cheia AI, întrebările scrise de utilizator sunt trimise către furnizorul
   modelului și acest lucru trebuie declarat.
4. Încarcă AAB-ul pe un canal de testare internă, verifică, apoi promovează în
   producție.
5. `eas submit --platform android` automatizează încărcarea.

### Publicare în App Store

1. Cont Apple Developer, apoi înregistrează aplicația în App Store Connect.
2. Completează fișa, capturi pentru 6.7" și 5.5", politică de confidențialitate.
3. `eas submit --platform ios` încarcă build-ul.
4. Trimite spre verificare din App Store Connect.

---

## Stare și teste

Etapele implementate, problemele găsite și rezolvate, abaterile de la
specificație și raportul de testare sunt în [PROGRESS.md](PROGRESS.md).

## Licență

`LICENSE` provine din șablonul `create-expo-app` (MIT, Expo / 650 Industries) și
acoperă codul de pornire, nu conținutul adăugat ulterior. Datele și pozele
exercițiilor provin din free-exercise-db, aflat în domeniu public (Unlicense).
