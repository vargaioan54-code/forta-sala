# PROGRESS — FORȚĂ

Jurnal de implementare. Ce e gata, ce probleme au apărut, cum au fost rezolvate,
ce a rămas și ce a fost testat efectiv.

Ultima actualizare: 2026-12-29.

---

## 1. Etape finalizate

| # | Etapă | Stare |
|---|---|---|
| 1 | Sistem de design + shell de navigație cu 4 taburi | gata |
| 2 | Strat de date normalizat + depozit offline versionat | gata |
| 3 | Bibliotecă de 155 de exerciții documentate în română | gata |
| 4 | Onboarding la prima pornire + ecran Profil | gata |
| 5 | Dashboard „Acasă” conform imaginii de referință | gata |
| 6 | Modul planuri: generare, editare, duplicare, ștergere | gata |
| 7 | Antrenament live conform imaginii de referință | gata |
| 8 | Rezumat la finalizarea antrenamentului | gata |
| 9 | Progres și statistici conform imaginii de referință | gata |
| 10 | Hartă musculară interactivă față/spate | gata |
| 11 | Antrenor personal (motor local + AI opțional) | gata |
| 12 | Unități kg/lbs funcționale în toată aplicația | gata |
| 13 | Testare în browser, documentație, raport | gata |

Aproximativ 13.900 de linii de TypeScript în `src/`, 17 ecrane.

---

## 2. Funcționalități implementate

**Date.** Depozit unic versionat (`src/date/depozit.ts`), schemă normalizată
pentru profil, preferințe, favorite, planuri → zile → exerciții, sesiuni →
exerciții → seturi, recorduri, măsurători, poze. Scrieri atomice prin funcții
pure. Export și import JSON. Resetare completă.

**Bibliotecă.** 155 de exerciții, 16 grupe musculare, fiecare cu poziție
inițială și finală (două poze reale), mușchi primari și secundari, echipament,
nivel, mecanică, pași de execuție, tehnică, respirație, greșeli frecvente,
siguranță, alternative. Căutare cu diacritice normalizate, filtre pe grupă,
echipament și nivel, favorite.

**Planuri.** Generare automată din profil (Full Body, Upper/Lower, PPL, pe
grupe, personalizat), creare manuală, editare, duplicare, ștergere, mai multe
programe simultane cu unul activ, zile de odihnă, reordonare exerciții,
configurare serii / repetări / pauză / greutate sugerată, notițe.

**Antrenament live.** Nume exercițiu și poziția în sesiune, bară de progres,
pozele de start și final, grupe musculare, instrucțiuni, greutatea folosită
anterior la același exercițiu, câmpuri de greutate și repetări, bifare pe set,
cronometru de pauză automat cu `+30s` și `Sari`, notificare și vibrație la
final de pauză, exercițiu următor/anterior, înlocuire exercițiu, adăugare
exercițiu suplimentar, notițe, pauză și reluare, salvare automată după fiecare
modificare.

**Rezumat.** Durată, număr de exerciții, serii, repetări, volum total,
recorduri noi, grupe lucrate, comparație cu media sesiunilor anterioare cu
același nume, evaluare de dificultate și energie, notiță.

**Progres.** Grafice din date reale, evoluția volumului, frecvență, număr de
antrenamente, timp la sală, recorduri, evoluție per exercițiu, istoric,
calendar de activitate, măsurători corporale. Perioade 7 / 30 / 90 / 365 zile
și tot istoricul.

**Antrenor.** Motor local care răspunde din datele reale ale utilizatorului —
explică exerciții, propune alternative, analizează progresul, ține cont de
recuperare, răspunde la termeni de glosar. Refuză explicit antrenamentul prin
durere și progresia forțată, cu îndrumare către specialist. AI extern doar dacă
e configurată o cheie.

**Profil și preferințe.** Date personale, obiectiv, nivel, program săptămânal,
echipamente, limitări, unități kg/lbs, pauză implicită, vibrație, 6 tipuri de
notificări comutabile individual, oră de reamintire, export date, resetare.

---

## 3. Probleme identificate și rezolvate

### 3.1 Pauza nu oprea cronometrul (funcțional, grav)

Butonul de pauză oprea doar afișajul. Timpul scurs era derivat din ceasul de
perete (`Date.now() − inceputLa`), deci secundele de pauză continuau să se
adune, iar la reluare cronometrul sărea înainte. Măsurat: `0:24` → pauză de
~7,5 s → la reluare `0:33`. Aceeași eroare ajungea și în istoric:
`finalizeazaSesiune` calcula `durataSec` tot ca `terminatLa − inceputLa`, deci
pauzele erau înregistrate ca timp de antrenament în statistici.

Rezolvat: `Sesiune` are acum `pauzaTotalaSec` și `pauzaDeLa`, ambele persistate.
`durataActiva(sesiune, acum)` din `src/logica/sesiune.ts` scade atât pauzele
încheiate cât și pauza în desfășurare, iar `finalizeazaSesiune` folosește exact
aceeași funcție — cele două nu mai pot ajunge să nu fie de acord. Pentru că
starea de pauză stă în sesiune, nu în componentă, pauza supraviețuiește și
închiderii aplicației. Schema a trecut de la versiunea 1 la 2, cu o migrație
care completează cele două câmpuri pentru datele existente.

### 3.2 Comutatorul kg/lbs nu era conectat (funcțional, grav)

Preferința `unitati` se salva din Profil, dar nimic nu o citea — toate
greutățile rămâneau în kg. Rezolvat prin `src/logica/unitati.ts` ca sursă unică
de conversie, aplicată în antrenament, rezumat, istoric, recorduri, progres,
hartă, măsurători, antrenor. Greutățile se **stochează întotdeauna în
kilograme** și se convertesc doar la afișare și la citirea câmpurilor, deci
istoricul rămâne comparabil când se schimbă unitatea.

### 3.3 Virgula zecimală era ștearsă în timp ce scriai

Câmpurile numerice controlate reconstruiau textul din valoarea parsată, deci
„82,” devenea `Number("82.")` = 82 → „82”, făcând imposibilă introducerea
greutăților cu zecimale. Rezolvat cu un tampon de text brut ținut cât timp
câmpul e în editare și eliberat la `onBlur` (`antrenament.tsx`, `profil.tsx`).

### 3.4 Greutate neformatată în rezumat

Defalcarea pe exerciții afișa valoarea brută din baza de date:
`1 set · 61.4617661363598×10`. Rezolvat prin `greutateScurta()`; acum afișează
`135,5×10`.

### 3.5 Legenda hărții musculare era aproape invizibilă

Gradientul legendei pornea de la opacitatea 0,15, în timp ce silueta pornește de
la 0,35 (`corp.tsx`), deci primele trepte nu corespundeau cu nimic de pe desen.
Verificat întâi că nu e o suprapunere de layout — cutiile măsurate nu se
intersectau — apoi aliniat gradientul la 0,35→1 și adăugată o margine fină.

### 3.6 `confirma` duplicat în 4 fișiere

Aceeași funcție de confirmare era copiată identic în `(tabs)/plan.tsx`,
`plan/[id].tsx`, `profil.tsx` și `antrenament.tsx`. Extrasă în
`src/ui/confirma.ts`.

### 3.7 Erori de corectitudine React semnalate de ESLint

- `antrenament.tsx` citea un `useRef` în timpul randării pentru greutatea
  anterioară — valoarea putea să nu se actualizeze. Convertit în state.
- Cronometrul de pauză decrementa un contor dintr-un efect, cascadând un render
  pe secundă. Înlocuit cu un singur temporizator pe capătul pauzei plus un puls
  de o secundă din care se derivă ambele cronometre. Ca efect secundar, pauza nu
  mai derapează dacă ecranul e înghețat de sistem.
- `(tabs)/_layout.tsx` producea componente anonime pentru iconițe.
- `exercitii.tsx` recrea `favorite` la fiecare render, invalidând degeaba
  memoizarea listei filtrate de 155 de exerciții.

### 3.8 Ghilimele românești inconsistente

Textele afișate deschideau corect cu ghilimea de jos (U+201E) dar închideau cu
ghilimea dreaptă de mașină de scris (U+0022), în loc de ghilimea superioară
dreaptă (U+201D). Reparate în toate textele vizibile cu `scripts/ghilimele.mjs`,
care sare peste liniile de comentariu.

### 3.9 Data brută ISO în răspunsul antrenorului

Antrenorul afișa `(2026-12-29)` în loc de data formatată ca în restul
aplicației. Rezolvat cu `dataScurta()`.

### 3.10 Butonul de închidere al antrenamentului, mort la intrare directă

`antrenament.tsx` chema `router.back()` necondiționat. Când ecranul e deschis
fără istoric de navigare — link direct, pornire la rece din notificare, sau
revenire în aplicație după ce sistemul a închis-o — nu există unde să te
întorci, iar butonul nu făcea nimic. Reprodus la testare: routerul a raportat
`The action 'GO_BACK' was not handled by any navigator`. Rezolvat cu
`router.canGoBack() ? router.back() : router.replace('/')`.

### 3.11 Acorduri greșite la singular

Ecranele arătau `1 exerciții`, `1 seturi` și „media celor 1 antrenamente
anterioare”. Istoricul și rezumatul folosesc acum `plural()` din
`statistici.ts`, iar comparația cu un singur antrenament anterior se formulează
la singular, fără numeral.

### 3.12 Probleme de infrastructură

- `expo-sqlite` se bloca silențios în browser, singurul mediu de verificare
  disponibil fără dispozitiv fizic. Vezi abaterea 4.1.
- Scripturile care interoghează CDN-ul expirau pentru că Node rezolva jsDelivr
  pe IPv6. Se rulează cu `node --dns-result-order=ipv4first`.
- Proiectul nu avea configurație ESLint. Generată cu `npx expo lint`
  (`eslint.config.js`).

---

## 4. Abateri de la specificație

### 4.1 AsyncStorage în loc de SQLite

Specificația cerea SQLite. Implementarea folosește AsyncStorage pentru că
`expo-sqlite` se blochează fără eroare în browser, iar browserul a fost singurul
mediu în care am putut verifica efectiv fluxurile în această etapă.

Impactul este limitat: tot accesul la date trece prin `src/date/depozit.ts`, deci
schimbarea atinge un singur fișier. Consecința practică este că întregul
document se serializează la fiecare scriere — irelevant la volumele unui jurnal
personal de sală, dar ar trebui schimbat înainte de a stoca poze de progres în
aceeași structură.

Migrarea la SQLite ar păstra aceeași schemă normalizată, deja reflectată în
`src/date/tipuri.ts`, și ar reimplementa `citeste`/`scrie` peste tabele.
Recomand să se facă după un test pe dispozitiv fizic.

### 4.2 Reordonare cu săgeți, nu drag & drop

Specificația cerea reordonarea exercițiilor prin tragere. Editorul folosește
butoane sus/jos. Funcționalitatea există și persistă corect; doar interacțiunea
diferă. Pentru drag & drop ar fi nevoie de
`react-native-draggable-flatlist` sau un gest construit peste `reanimated`.

### 4.3 Temă deschisă nefolosită

`preferinte.temaIntunecata` se salvează, dar nu există temă deschisă și nici
comutator în Profil. Aplicația e doar în temă întunecată, conform imaginii de
referință. Câmpul rămâne pentru o implementare ulterioară.

### 4.4 Antrenorul AI e opțional

Conform cerinței de degradare grațioasă, antrenorul funcționează complet fără
nicio cheie, pe motorul local. Cheia `EXPO_PUBLIC_ANTHROPIC_API_KEY` este
opțională și **nu se apelează niciun serviciu plătit implicit**. Atenție:
variabilele `EXPO_PUBLIC_*` ajung în pachetul compilat, deci pentru distribuție
publică apelul ar trebui mutat în spatele unui server propriu.

---

## 5. Raport de testare

Testare manuală în browser (Expo web), pe fluxuri reale, cu date reale generate
în aplicație.

### Verificări automate

| Verificare | Rezultat |
|---|---|
| `npx tsc --noEmit` | 0 erori |
| `npx eslint src` | 0 erori, 0 avertismente |
| `node scripts/verifica-poze.mjs` | 310 poze verificate, 0 lipsă |

### Fluxuri testate

| Flux | Rezultat |
|---|---|
| Onboarding și generare plan inițial | trece |
| Dashboard: salut, calendar săptămânal, card antrenament | trece |
| Pornire antrenament din dashboard | trece |
| Bifare seturi, calcul volum în antet | trece |
| Cronometru de pauză: pornire automată, numărătoare, `+30s`, `Sari` | trece |
| Pauză/reluare antrenament | trece (după remedierea 3.1) |
| Finalizare antrenament și ecran de rezumat | trece |
| Plan: editare, reordonare, serii, adăugare exercițiu din căutare | trece |
| Plan: duplicare, ștergere, creare plan nou | trece |
| Bibliotecă: căutare, filtre pe grupă/echipament/nivel, favorite | trece |
| Hartă musculară: selecție grupă, intensitate, filtre | trece |
| Antrenor offline: răspunsuri din date reale | trece |
| Comutare kg ↔ lbs, dus-întors fără pierdere de precizie | trece |
| Funcționare fără rețea | trece |
| Istoric, recorduri, măsurători | trece |
| Durata salvată exclude pauzele | trece (după remedierea 3.1) |
| Migrare depozit v1 → v2 pe date existente | trece |
| Închidere antrenament deschis ca link direct | trece (după remedierea 3.10) |

### Detalii pe verificările cu măsurători

**Pauza, verificată cu cifre.** Remedierea 3.1 a fost confirmată pe o sesiune
reală, nu doar prin citirea codului.

| Verificare | Măsurat | Rezultat |
|---|---|---|
| Pauza oprește ceasul | `25:43` → 28 s de pauză → `25:43` | trece |
| Reluarea nu sare înainte | reluat din `25:43`, nu din `26:10` | trece |
| Ceasul brut vs. cel activ | brut `26:34`, activ `26:07`, diferență exact 27 s | trece |
| Pauza supraviețuiește reîncărcării | `26:12` înainte, `26:12` după, bannerul rămâne | trece |
| Ceasul stă pe pauză și la navigarea între exerciții | `26:12` pe toate cele 6 | trece |
| Durata salvată exclude pauza | salvat `26:12`, brut `28:33`, pauză 141 s | trece |
| Migrarea v1 → v2 nu strică nimic | `versiune: 2`, 3 sesiuni intacte, 0 erori | trece |
| Statisticile folosesc timpul activ | „34 min la sală” = 390 + 66 + 1572 s | trece |

Sesiunile dinainte de migrare primesc `pauzaTotalaSec: 0`, deci durata lor
afișată rămâne neschimbată. Migrarea rulează la citire și se scrie pe disc abia
la prima modificare — de aceea `versiune` a rămas `1` în stocare până la prima
apăsare pe pauză, apoi a trecut la `2`.

**Unități.** În lbs: 82,5 kg → 181,9 lb; 65 → 143,3 lb; 87 → 191,8 lb; volume
5.512 lb / 1.355 lb / 6.867 lb. Introdus „135,5” lb → stocat
`61,4617661363598` kg → reafișat 135,5 lb, deci conversia e reversibilă exact.
Comutat înapoi pe kg: același set citește 61,5 kg, recordurile 65 și 87 kg,
volumul 3,1 t. Istoricul rămâne comparabil peste schimbarea de unitate.

**Fără rețea.** Navigarea între taburi funcționează, niciun ecran gol, nicio
eroare de pagină. Un set bifat offline s-a scris corect în stocare
(`1/21 · 600 kg` → `2/21 · 1,2 t`) și cronometrul de pauză a pornit. Singurele
erori sunt încărcările de poze de pe CDN, care se reiau la revenirea online.

**Planuri.** Duplicare → `Upper / Lower · masă musculară (copie)`. Ștergere →
confirmare, rândul dispare și rămâne dispărut după navigare. Creare → plan nou
cu 7 zile de odihnă, deschis direct în editor.

### Neconformități cunoscute, netratate

**Zgomot în consola de dezvoltare, doar pe web.** Șase avertismente
`Unknown event handler property onStartShouldSetResponder` și înrudite, pe
ecranul cu harta musculară. Provin din `expo-router/entry.bundle` —
react-native-web pasează proprietăți de responder RN către noduri DOM SVG. Nu e
cod al aplicației, nu apare pe Android sau iOS, nu afectează funcționarea.

**Fără limite de interval pe câmpurile numerice.** Aplicația acceptă valori
absurde, de exemplu 6160 kg × 1100 repetări, fără să avertizeze. Nu corupe
nimic — calculele rămân corecte — dar o greșeală de tastare poate strica
graficele de progres până la corectarea manuală a setului. Merită adăugate
limite rezonabile.

**Netestat pe dispozitiv fizic.** Toate verificările de mai sus sunt pe Expo
web. Vibrația, notificările locale, zonele sigure și gesturile native nu au fost
confirmate pe Android sau iOS. Acesta e următorul pas necesar.

---

## 6. Ce a rămas de făcut

Ordonat după ce aduce cel mai mult.

1. **Test pe telefon real** — Expo Go pe Android, apoi un build de preview.
   Singura verificare care lipsește cu adevărat.
2. **Limite pe câmpurile numerice** — greutate și repetări, cu avertisment la
   valori improbabile.
3. **Migrare la SQLite** — abaterea 4.1, de făcut după testul pe dispozitiv.
4. **Drag & drop la reordonare** — abaterea 4.2.
5. **Poze de progres** — structura de date există (`poze`), ecranul nu.
6. **Teste automate** — momentan nu există niciun test unitar. Candidații
   evidenți sunt `statistici.ts`, `unitati.ts`, `plan.ts` și
   `durataActiva`/`inchidePauza` din `sesiune.ts`, toate funcții pure.
7. **Temă deschisă** — abaterea 4.3.
8. **Sincronizare între dispozitive** — nu există; ar necesita un backend.

---

## 7. Note de lucru

- Testarea în browser a suprascris clipboardul sistemului cu exportul JSON al
  aplicației, prin butonul de export din Profil.
- Verificarea fluxurilor s-a făcut în sesiunea de Chrome a utilizatorului. Nu s-a
  modificat nimic în afara paginii `localhost:8081`.
- Planurile și sesiunile create în timpul testelor sunt date reale în depozitul
  local și pot fi șterse din Profil → resetare.
