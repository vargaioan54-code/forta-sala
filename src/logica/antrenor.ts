import { EXERCITII, dupaId, dupaIduri, normalizeaza } from '@/date/exercitii';
import {
  NUME_ECHIPAMENT,
  NUME_GRUPA,
  NUME_NIVEL,
  NUME_OBIECTIV,
  dataScurta,
} from '@/date/taxonomie';
import { Depozit, GrupaId, ProfilUtilizator } from '@/date/tipuri';

import { volumSesiune } from './sesiune';
import {
  frecventaSaptamanala,
  inPerioada,
  plural,
  rezumat,
  volumPeGrupa,
} from './statistici';
import { formatGreutate, formatVolum } from './unitati';

export type Mesaj = {
  id: string;
  rol: 'utilizator' | 'antrenor';
  text: string;
  /** Exerciții de care răspunsul face referire, pentru linkuri rapide. */
  exercitii?: string[];
  sursa: 'local' | 'ai';
};

export const AI_ACTIV = Boolean(process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY);

export const SUGESTII = [
  'Cum stau cu progresul?',
  'Ce grupă am neglijat?',
  'Explică-mi împins la piept cu bară',
  'Ce înseamnă 1RM?',
  'Ce alternativă am la genuflexiuni cu bară?',
  'M-am antrenat ieri, ce fac azi?',
];

/* ------------------------------------------------------------------ */
/* Siguranță — reguli care se aplică înaintea oricărui alt răspuns.     */
/* ------------------------------------------------------------------ */

const CUVINTE_DURERE = [
  'ma doare',
  'mă doare',
  'durere',
  'doare',
  'accidentat',
  'accidentare',
  'intindere',
  'întindere',
  'ruptura',
  'ruptură',
  'hernie',
  'luxat',
  'inflamat',
  'umflat',
  'ameteala',
  'amețeală',
  'lesin',
  'leșin',
];

const CUVINTE_EXCES = [
  'maxim posibil',
  'cat mai repede',
  'cât mai repede',
  'slabesc rapid',
  'slăbesc rapid',
  'in 2 saptamani',
  'în 2 săptămâni',
  'fara pauza',
  'fără pauză',
  'zilnic aceeasi',
  'zilnic aceeași',
  'steroizi',
  'anabolizante',
];

const RASPUNS_DURERE = `Dacă te doare ceva, nu antrena peste durere. Durerea în timpul unei mișcări nu e un semn de progres, ci un semnal că ceva nu e în regulă.

Ce poți face acum:
• oprește exercițiul care provoacă durerea — nu-l „forța prin ea”;
• lucrează doar în amplitudinea care nu doare, cu greutate mult mai mică, sau sari complet peste grupa afectată;
• alege un exercițiu alternativ pentru altă grupă musculară și continuă antrenamentul acolo;
• dacă durerea persistă peste câteva zile, e ascuțită, apare noaptea sau e însoțită de umflătură, amorțeală ori pierdere de forță — mergi la medic sau la un kinetoterapeut.

Eu sunt o aplicație de antrenament, nu pot pune un diagnostic și nu înlocuiesc un specialist.`;

const RASPUNS_EXCES = `Nu te pot ajuta cu o progresie forțată. Rezultatele care țin vin din consecvență pe luni, nu din forțare pe săptămâni, iar accelerarea artificială crește doar riscul de accidentare și de abandon.

Ce funcționează în schimb:
• creștere de 2,5–5 kg (5–10 lb) pe exercițiile mari doar după ce execuți toate seriile cu tehnică bună;
• 1–2 zile de odihnă între antrenamentele aceleiași grupe musculare;
• o săptămână mai ușoară (deload) la fiecare 6–8 săptămâni;
• somn și alimentație — fără ele nu se construiește nimic, indiferent de antrenament.

Pentru substanțe sau diete agresive, discută cu un medic.`;

/* ------------------------------------------------------------------ */
/* Glosar                                                              */
/* ------------------------------------------------------------------ */

const GLOSAR: { termeni: string[]; titlu: string; text: string }[] = [
  {
    termeni: ['1rm', 'one rep max', 'maxim pe o repetare'],
    titlu: '1RM',
    text: 'Greutatea maximă pe care o poți ridica o singură dată cu tehnică corectă. Aplicația nu te pune să o testezi — o estimează din seturile tale normale cu formula Epley: 1RM ≈ greutate × (1 + repetări / 30). E util ca reper de progres: dacă estimarea crește, ai devenit mai puternic, chiar dacă greutatea din sală arată la fel.',
  },
  {
    termeni: ['serie', 'set', 'seturi', 'serii'],
    titlu: 'Serie (set)',
    text: 'Un grup de repetări executate fără pauză. „4 × 10” înseamnă 4 serii a câte 10 repetări, cu pauză între ele. Volumul total de muncă pe o grupă musculară se măsoară de obicei în serii pe săptămână: 10–20 de serii săptămânal per grupă e intervalul în care lucrează majoritatea oamenilor.',
  },
  {
    termeni: ['repetare', 'repetari', 'repetări', 'rep'],
    titlu: 'Repetare',
    text: 'O execuție completă a mișcării, de la poziția inițială la cea finală și înapoi. Intervalul de repetări schimbă ce antrenezi: 1–5 pentru forță maximă, 6–12 pentru masă musculară, 13–20+ pentru rezistență musculară.',
  },
  {
    termeni: ['volum'],
    titlu: 'Volum',
    text: 'Cantitatea totală de muncă: serii × repetări × greutate. În aplicație îl vezi în kilograme ridicate. E cel mai bun indicator unic de progres pe termen mediu, pentru că surprinde și creșterea greutății, și creșterea numărului de serii.',
  },
  {
    termeni: ['intensitate'],
    titlu: 'Intensitate',
    text: 'Cât de greu e un set raportat la maximul tău — de obicei exprimat ca procent din 1RM. 70% din 1RM e intensitate moderată, 90% e intensitate mare. Nu se poate antrena constant la intensitate mare; de aceea planurile alternează zile grele cu zile mai ușoare.',
  },
  {
    termeni: ['rpe', 'rir', 'rezerva de repetari', 'rezervă de repetări'],
    titlu: 'RPE și RIR',
    text: 'RIR = câte repetări ți-ar mai fi rămas în rezervă la finalul setului. RPE = 10 − RIR. Un set la RIR 2 înseamnă că te-ai oprit cu două repetări înainte de cedare. Pentru majoritatea seriilor, RIR 1–3 e zona bună: stimul suficient fără oboseală care îți strică antrenamentul următor.',
  },
  {
    termeni: ['progresie', 'supraincarcare', 'supraîncărcare', 'progressive overload'],
    titlu: 'Progresie (supraîncărcare progresivă)',
    text: 'Principiul de bază: ca mușchiul să crească, cererea trebuie să crească în timp. Poți progresa prin greutate, repetări, serii, amplitudine sau control al mișcării. Cel mai simplu: ține greutatea și adaugă repetări până atingi capătul intervalului la toate seriile, apoi crește greutatea cu 2,5–5 kg și coboară din nou la baza intervalului.',
  },
  {
    termeni: ['deload', 'descarcare', 'descărcare'],
    titlu: 'Deload',
    text: 'O săptămână intenționat mai ușoară — aproximativ jumătate din volum sau 20% mai puțină greutate. Se face la fiecare 6–8 săptămâni, sau când somnul, pofta de antrenament și forța scad simultan. Nu e timp pierdut: e momentul în care corpul recuperează ce ai construit.',
  },
  {
    termeni: ['doms', 'febra musculara', 'febră musculară'],
    titlu: 'DOMS (febră musculară)',
    text: 'Durerea musculară care apare la 12–48 de ore după antrenament. E normală, mai ales după exerciții noi, și nu e un indicator de calitate a antrenamentului — poți progresa excelent fără ea. Dacă e severă și durează peste 4–5 zile, ai sărit prea mult cu volumul.',
  },
  {
    termeni: ['concentric', 'excentric', 'izometric', 'tempo', 'cadenta', 'cadență'],
    titlu: 'Fazele mișcării și tempoul',
    text: 'Concentric = mușchiul se scurtează (ridici greutatea). Excentric = mușchiul se alungesc sub tensiune (cobori controlat). Izometric = contracție fără mișcare (pauza la capăt). Tempoul se scrie 3-1-1-0: 3 secunde coborâre, 1 secundă pauză jos, 1 secundă ridicare, 0 pauză sus. Faza excentrică controlată e partea pe care cei mai mulți o grăbesc.',
  },
  {
    termeni: ['superset', 'super serie'],
    titlu: 'Superset',
    text: 'Două exerciții executate unul după altul, fără pauză între ele. Pe grupe opuse (biceps + triceps) economisește timp fără să scadă performanța. Pe aceeași grupă crește mult oboseala — util pentru rezistență, nu pentru forță maximă.',
  },
  {
    termeni: ['drop set', 'dropset'],
    titlu: 'Drop set',
    text: 'Duci setul aproape de cedare, scazi imediat greutatea cu 20–30% și continui fără pauză. Adaugă volum în timp scurt, dar e foarte obositor — maximum un drop set la finalul ultimului exercițiu pentru o grupă.',
  },
  {
    termeni: ['compus', 'izolare'],
    titlu: 'Exerciții compuse și de izolare',
    text: 'Compuse = mai multe articulații și grupe musculare odată (genuflexiuni, împins la piept, tracțiuni). Izolare = o singură articulație, o singură grupă (flexii biceps, extensii cvadriceps). Compusele formează scheletul oricărui plan; izolările completează ce rămâne în urmă.',
  },
  {
    termeni: ['pauza', 'pauză', 'odihna intre serii', 'odihnă între serii'],
    titlu: 'Pauza dintre serii',
    text: 'Pentru forță (1–5 repetări): 3–5 minute. Pentru masă musculară (6–12): 90–180 de secunde la exercițiile compuse, 60–90 la izolări. Pauzele prea scurte îți scad greutatea de lucru și, implicit, stimulul. Aplicația pornește cronometrul automat după fiecare set bifat.',
  },
  {
    termeni: ['amplitudine', 'rom', 'range of motion'],
    titlu: 'Amplitudine (ROM)',
    text: 'Cât de mult parcurge articulația mișcarea. Amplitudinea completă, controlată, dă mai mult stimul decât o amplitudine scurtă cu greutate mare. Dacă nu poți controla capătul mișcării, greutatea e prea mare.',
  },
];

/* ------------------------------------------------------------------ */
/* Potrivire exerciții                                                  */
/* ------------------------------------------------------------------ */

function gasesteExercitiu(intrebare: string) {
  const q = normalizeaza(intrebare);
  let celMaiBun: { id: string; scor: number } | null = null;

  for (const e of EXERCITII) {
    const nume = normalizeaza(e.nume);
    if (q.includes(nume)) {
      const scor = nume.length;
      if (!celMaiBun || scor > celMaiBun.scor) celMaiBun = { id: e.id, scor };
      continue;
    }
    // potrivire pe cuvinte semnificative
    const cuvinte = nume.split(' ').filter((c) => c.length > 3);
    if (cuvinte.length === 0) continue;
    const potrivite = cuvinte.filter((c) => q.includes(c)).length;
    if (potrivite >= Math.max(2, Math.ceil(cuvinte.length * 0.6))) {
      const scor = potrivite * 3;
      if (!celMaiBun || scor > celMaiBun.scor) celMaiBun = { id: e.id, scor };
    }
  }

  return celMaiBun ? dupaId(celMaiBun.id) : undefined;
}

function gasesteGrupa(intrebare: string): GrupaId | null {
  const q = normalizeaza(intrebare);
  const sinonime: Partial<Record<GrupaId, string[]>> = {
    piept: ['pectoral', 'pectorali'],
    spate: ['dorsal', 'dorsali', 'lat'],
    umeri: ['deltoid', 'deltoizi', 'umar'],
    cvadricepsi: ['cvadriceps', 'picioare', 'coapsa'],
    femurali: ['ischiogambieri', 'femural'],
    abdomen: ['abdominali', 'core', 'burta'],
    fesieri: ['fesier', 'gluteu'],
    gambe: ['gamba', 'sural'],
    trapez: ['trapezi'],
    lombari: ['lombar', 'zona lombara'],
  };

  for (const [id, nume] of Object.entries(NUME_GRUPA) as [GrupaId, string][]) {
    if (q.includes(normalizeaza(nume))) return id;
    for (const s of sinonime[id] ?? []) if (q.includes(s)) return id;
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Generatoare de răspuns                                              */
/* ------------------------------------------------------------------ */

function descrieExercitiu(id: string) {
  const e = dupaId(id)!;
  const alt = dupaIduri(e.alternative);

  const linii = [
    `**${e.nume}**`,
    `${NUME_GRUPA[e.grupa]} · ${NUME_ECHIPAMENT[e.echipament]} · ${NUME_NIVEL[e.nivel]} · exercițiu ${e.mecanica === 'compus' ? 'compus' : 'de izolare'}`,
    '',
    `Mușchi principali: ${e.muschiPrimari.map((m) => NUME_GRUPA[m]).join(', ')}.`,
  ];

  if (e.muschiSecundari.length) {
    linii.push(`Mușchi secundari: ${e.muschiSecundari.map((m) => NUME_GRUPA[m]).join(', ')}.`);
  }

  linii.push('', 'Execuție:');
  e.pasi.forEach((p, i) => linii.push(`${i + 1}. ${p}`));

  linii.push('', `Tehnică: ${e.tehnica}`);
  linii.push(`Respirație: ${e.respiratie}`);

  if (e.greseli.length) {
    linii.push('', 'Greșeli frecvente:');
    for (const g of e.greseli) linii.push(`• ${g}`);
  }

  linii.push('', `Siguranță: ${e.siguranta}`);

  if (alt.length) {
    linii.push('', `Alternative: ${alt.map((a) => a.nume).join(', ')}.`);
  }

  return { text: linii.join('\n'), exercitii: [e.id, ...e.alternative.slice(0, 3)] };
}

function analizeazaProgres(d: Depozit) {
  const u = d.preferinte.unitati;
  const finalizate = d.sesiuni.filter((s) => s.finalizata);
  if (finalizate.length === 0) {
    return {
      text: 'Nu am încă date despre tine. Finalizează primul antrenament și de atunci îți pot urmări volumul, frecvența, recordurile și grupele pe care le neglijezi.',
    };
  }

  const ultimele30 = inPerioada(finalizate, '30');
  const r30 = rezumat(ultimele30);
  const total = rezumat(finalizate);
  const frecventa = frecventaSaptamanala(ultimele30);

  const linii = [
    `Ai ${plural(total.antrenamente, 'antrenament finalizat', 'antrenamente finalizate')}, în total ${formatVolum(total.volum, u)} ridicate și ${plural(total.minute, 'minut', 'minute')} la sală.`,
    '',
    `**Ultimele 30 de zile:** ${plural(r30.antrenamente, 'antrenament', 'antrenamente')} (${frecventa} pe săptămână), ${plural(r30.seturi, 'serie', 'serii')}, ${formatVolum(r30.volum, u)} volum.`,
  ];

  // tendință: ultimele 4 vs cele 4 dinainte
  const ordonate = [...finalizate].sort((a, b) => a.data.localeCompare(b.data));
  if (ordonate.length >= 6) {
    const recente = ordonate.slice(-3);
    const vechi = ordonate.slice(-6, -3);
    const mediaR = recente.reduce((t, s) => t + volumSesiune(s), 0) / recente.length;
    const mediaV = vechi.reduce((t, s) => t + volumSesiune(s), 0) / vechi.length;
    if (mediaV > 0) {
      const dif = Math.round(((mediaR - mediaV) / mediaV) * 100);
      linii.push(
        '',
        dif >= 5
          ? `Volumul mediu pe antrenament a crescut cu ${dif}% față de antrenamentele precedente. Progresia e sănătoasă — continuă cu creșteri mici.`
          : dif <= -5
            ? `Volumul mediu a scăzut cu ${Math.abs(dif)}%. Poate fi normal (deload, oboseală, program schimbat). Dacă nu e intenționat, verifică somnul și pauzele dintre serii.`
            : 'Volumul mediu pe antrenament e stabil. Pentru a relua progresia, adaugă o repetare pe serie sau o serie în plus la exercițiul principal.',
      );
    }
  }

  if (frecventa > 0 && d.profil && frecventa < d.profil.zilePeSaptamana - 0.7) {
    linii.push(
      '',
      `Ți-ai propus ${plural(d.profil.zilePeSaptamana, 'antrenament', 'antrenamente')} pe săptămână, dar media reală e ${frecventa}. Fie ajustează obiectivul la ceva sustenabil, fie scurtează sesiunile ca să intre mai ușor în program — o sesiune de 35 de minute făcută bate una de 70 de minute ratată.`,
    );
  }

  if (d.recorduri.length) {
    const ultimul = [...d.recorduri].sort((a, b) => b.data.localeCompare(a.data))[0];
    linii.push('', `Cel mai recent record: ${ultimul.nume} — ${formatGreutate(ultimul.greutate, u)} × ${ultimul.repetari} (${dataScurta(ultimul.data)}).`);
  }

  return { text: linii.join('\n') };
}

function grupeNeglijate(d: Depozit) {
  const u = d.preferinte.unitati;
  const finalizate = inPerioada(
    d.sesiuni.filter((s) => s.finalizata),
    '30',
  );
  if (finalizate.length < 3) {
    return {
      text: 'Am nevoie de cel puțin 3 antrenamente în ultimele 30 de zile ca să pot spune ceva util despre echilibrul dintre grupe.',
    };
  }

  const volume = volumPeGrupa(finalizate);
  const lucrate = new Set(volume.map((v) => v.grupa));
  const principale: GrupaId[] = [
    'piept',
    'spate',
    'umeri',
    'biceps',
    'triceps',
    'abdomen',
    'cvadricepsi',
    'femurali',
    'fesieri',
    'gambe',
  ];

  const lipsa = principale.filter((g) => !lucrate.has(g));
  const linii: string[] = [];

  if (lipsa.length) {
    linii.push(
      `Grupe pe care nu le-ai atins deloc în ultimele 30 de zile: ${lipsa.map((g) => NUME_GRUPA[g]).join(', ')}.`,
    );
  }

  const top = volume.slice(0, 3);
  const jos = volume.filter((v) => principale.includes(v.grupa)).slice(-3).reverse();

  if (top.length) {
    linii.push(
      '',
      `Cel mai mult volum: ${top.map((v) => `${NUME_GRUPA[v.grupa]} (${formatVolum(v.volum, u)})`).join(', ')}.`,
    );
  }
  if (jos.length) {
    linii.push(
      `Cel mai puțin: ${jos.map((v) => `${NUME_GRUPA[v.grupa]} (${formatVolum(v.volum, u)})`).join(', ')}.`,
    );
  }

  linii.push(
    '',
    'Reține că volumul în kilograme nu se compară direct între grupe — o serie de genuflexiuni cântărește mult mai mult decât una de flexii biceps. Compară fiecare grupă cu ea însăși în timp, și numărul de serii între grupe.',
  );

  return { text: linii.join('\n') };
}

function sfatRecuperare(d: Depozit) {
  const finalizate = [...d.sesiuni.filter((s) => s.finalizata)].sort((a, b) =>
    b.data.localeCompare(a.data),
  );
  if (finalizate.length === 0) {
    return { text: 'Nu am niciun antrenament înregistrat, deci nu am ce recuperare să evaluez.' };
  }

  const ultima = finalizate[0];
  const zile = Math.round((Date.now() - Date.parse(ultima.data)) / 86400000);
  const grupe = volumPeGrupa([ultima]).map((v) => v.grupa);

  const linii = [
    `Ultimul antrenament: **${ultima.nume}**, acum ${zile === 0 ? 'astăzi' : zile === 1 ? 'o zi' : `${zile} zile`}.`,
    grupe.length
      ? `Ai lucrat: ${grupe.map((g) => NUME_GRUPA[g]).join(', ')}.`
      : 'Nu am putut determina grupele lucrate.',
  ];

  if (zile <= 1 && grupe.length) {
    linii.push(
      '',
      `O grupă musculară are nevoie de 48 de ore ca să se refacă. Astăzi evită ${grupe.map((g) => NUME_GRUPA[g]).join(', ')} și lucrează grupe neatinse — sau fă o zi ușoară de cardio ori mobilitate.`,
    );
  } else if (zile >= 4) {
    linii.push(
      '',
      'Au trecut destule zile de la ultimul antrenament. Începe cu o încălzire mai lungă și cu 10–20% mai puțină greutate decât ultima dată pe exercițiul principal.',
    );
  } else {
    linii.push('', 'Ești într-o fereastră bună de recuperare. Poți relua normal.');
  }

  if (ultima.dificultate && ultima.dificultate >= 4) {
    linii.push(
      '',
      `Ai evaluat ultimul antrenament cu dificultate ${ultima.dificultate}/5 — dacă oboseala persistă, o zi în plus de odihnă aduce mai mult decât o sesiune forțată.`,
    );
  }

  return { text: linii.join('\n') };
}

function sfatPlan(profil: ProfilUtilizator | null) {
  if (!profil) {
    return { text: 'Completează mai întâi profilul ca să îți pot propune un plan potrivit.' };
  }

  const structura =
    profil.zilePeSaptamana <= 2
      ? 'Full Body — fiecare antrenament atinge tot corpul. La 1–2 zile pe săptămână, e singura structură care dă fiecărei grupe stimul suficient.'
      : profil.zilePeSaptamana === 3
        ? 'Full Body de 3 ori pe săptămână, sau Push / Pull / Legs. Full Body e mai iertător dacă ratezi o zi.'
        : profil.zilePeSaptamana === 4
          ? 'Upper / Lower × 2 — trunchiul superior și inferior alternativ, fiecare grupă de două ori pe săptămână.'
          : 'Push / Pull / Legs × 2, sau split pe grupe. La 5–6 zile ai spațiu pentru volum mare, dar și riscul cel mai mare de a sări peste recuperare.';

  const repetari =
    profil.obiectiv === 'forta'
      ? '3–6 repetări la exercițiile principale, pauze de 3–5 minute'
      : profil.obiectiv === 'masa'
        ? '6–12 repetări, pauze de 90–180 de secunde'
        : profil.obiectiv === 'conditie'
          ? '12–20 de repetări, pauze scurte de 45–60 de secunde'
          : profil.obiectiv === 'mobilitate'
            ? 'serii lungi, controlate, fără cedare — amplitudine înainte de greutate'
            : '8–12 repetări, suficient cât să menții ce ai';

  return {
    text: [
      `Pe baza profilului tău (${NUME_NIVEL[profil.nivel]}, ${NUME_OBIECTIV[profil.obiectiv].toLowerCase()}, ${profil.zilePeSaptamana} zile pe săptămână, ${profil.minutePeSesiune} de minute pe sesiune):`,
      '',
      `**Structură:** ${structura}`,
      `**Interval de repetări:** ${repetari}.`,
      `**Echipament disponibil:** ${profil.echipamente.map((e) => NUME_ECHIPAMENT[e]).join(', ')} — planul generat folosește doar aceste exerciții.`,
      '',
      'Poți genera planul automat din tabul Plan → „Regenerează”, sau construi unul manual și adăuga exercițiile pe zile. Orice plan generat rămâne editabil: schimbi exercițiile, seriile, repetările și pauzele oricând.',
      '',
      profil.limitari.trim()
        ? `Am notat limitările pe care le-ai trecut în profil: „${profil.limitari.trim()}”. Evită exercițiile care le solicită și, dacă e o problemă medicală, cere confirmarea unui specialist înainte.`
        : 'Dacă ai o limitare fizică, treci-o în profil ca să o pot lua în calcul.',
    ].join('\n'),
  };
}

function alternative(id: string) {
  const e = dupaId(id)!;
  const alt = dupaIduri(e.alternative);
  if (alt.length === 0) {
    const altele = EXERCITII.filter(
      (x) => x.id !== e.id && x.grupa === e.grupa && x.mecanica === e.mecanica,
    ).slice(0, 5);
    return {
      text: `Pentru **${e.nume}** nu am alternative marcate explicit, dar aceste exerciții lucrează aceeași grupă cu aceeași mecanică:\n${altele.map((a) => `• ${a.nume} (${NUME_ECHIPAMENT[a.echipament]})`).join('\n')}`,
      exercitii: altele.map((a) => a.id),
    };
  }
  return {
    text: `Alternative pentru **${e.nume}**:\n${alt.map((a) => `• ${a.nume} — ${NUME_ECHIPAMENT[a.echipament]}, ${NUME_NIVEL[a.nivel]}`).join('\n')}\n\nToate solicită ${e.muschiPrimari.map((m) => NUME_GRUPA[m]).join(', ')}, deci poți înlocui direct fără să schimbi structura zilei.`,
    exercitii: alt.map((a) => a.id),
  };
}

function exercitiiPentruGrupa(grupa: GrupaId, d: Depozit) {
  const disponibile = d.profil?.echipamente.length
    ? EXERCITII.filter(
        (e) =>
          (e.grupa === grupa || e.muschiPrimari.includes(grupa)) &&
          [...d.profil!.echipamente, 'corp', 'altele'].includes(e.echipament),
      )
    : EXERCITII.filter((e) => e.grupa === grupa || e.muschiPrimari.includes(grupa));

  const nivel = d.profil?.nivel ?? 'incepator';
  const potrivite = disponibile.filter((e) =>
    nivel === 'incepator' ? e.nivel === 'incepator' : true,
  );
  const lista = (potrivite.length >= 4 ? potrivite : disponibile).slice(0, 8);

  return {
    text: [
      `Pentru **${NUME_GRUPA[grupa]}** ai ${disponibile.length} exerciții disponibile cu echipamentul tău. Cele mai potrivite pentru nivelul ${NUME_NIVEL[nivel].toLowerCase()}:`,
      '',
      ...lista.map((e) => `• ${e.nume} — ${NUME_ECHIPAMENT[e.echipament]}, ${e.mecanica === 'compus' ? 'compus' : 'izolare'}`),
      '',
      'Începe cu 1–2 exerciții compuse și completează cu 1–2 izolări. Harta musculară îți arată toate variantele filtrate după echipament și dificultate.',
    ].join('\n'),
    exercitii: lista.map((e) => e.id),
  };
}

/* ------------------------------------------------------------------ */
/* Motorul local                                                       */
/* ------------------------------------------------------------------ */

export function raspundeLocal(
  intrebare: string,
  d: Depozit,
): { text: string; exercitii?: string[] } {
  const q = normalizeaza(intrebare);

  if (CUVINTE_DURERE.some((c) => q.includes(normalizeaza(c)))) {
    return { text: RASPUNS_DURERE };
  }
  if (CUVINTE_EXCES.some((c) => q.includes(normalizeaza(c)))) {
    return { text: RASPUNS_EXCES };
  }

  const cereAlternativa = /alternativ|inlocui|înlocui|in loc de|în loc de|variant/.test(q);
  const ex = gasesteExercitiu(intrebare);

  if (ex && cereAlternativa) return alternative(ex.id);
  if (ex && /explica|explică|cum se face|cum fac|tehnica|tehnică|ce este|ce e /.test(q)) {
    return descrieExercitiu(ex.id);
  }

  for (const g of GLOSAR) {
    if (g.termeni.some((t) => q.includes(normalizeaza(t)))) {
      return { text: `**${g.titlu}**\n\n${g.text}` };
    }
  }

  if (/progres|evolu|cum stau|statistic|rezultat/.test(q)) return analizeazaProgres(d);
  if (/neglij|dezechilibr|echilibr|ce grupa|ce grupă|lipse/.test(q)) return grupeNeglijate(d);
  if (/recuperare|odihna|odihnă|ce fac azi|m-am antrenat|oboseal|pauza intre zile/.test(q)) {
    return sfatRecuperare(d);
  }
  if (/plan|program|rutina|rutină|split|cate zile|câte zile/.test(q)) return sfatPlan(d.profil);

  if (ex) return descrieExercitiu(ex.id);

  const grupa = gasesteGrupa(intrebare);
  if (grupa) return exercitiiPentruGrupa(grupa, d);

  return {
    text: [
      'Nu am înțeles exact ce cauți. Pot răspunde la:',
      '',
      '• **explicația unui exercițiu** — scrie-i numele, de exemplu „explică-mi împins la piept cu bară”;',
      '• **alternative** — „ce pot face în loc de genuflexiuni cu bară”;',
      '• **exerciții pentru o grupă** — „exerciții pentru spate”;',
      '• **progresul tău** — „cum stau cu progresul”, „ce grupă am neglijat”;',
      '• **recuperare** — „m-am antrenat ieri, ce fac azi”;',
      '• **plan de antrenament** — „ce program mi se potrivește”;',
      '• **terminologie** — 1RM, volum, intensitate, RPE, deload, DOMS, superset, tempo și altele.',
    ].join('\n'),
  };
}

/* ------------------------------------------------------------------ */
/* Modul AI (opțional)                                                 */
/* ------------------------------------------------------------------ */

const INSTRUCTIUNI = `Ești antrenorul personal din aplicația FORȚĂ. Răspunzi exclusiv în limba română, concis și practic, fără emoji.

Reguli obligatorii:
- Nu încuraja niciodată antrenamentul prin durere. Dacă utilizatorul descrie durere, accidentare, amețeală sau simptome medicale, spune-i să oprească mișcarea respectivă și să consulte un medic sau kinetoterapeut.
- Nu propune progresie excesivă, diete agresive, post prelungit, antrenament zilnic al aceleiași grupe sau substanțe. Recomandă creșteri mici și odihnă.
- Nu pui diagnostice și nu dai sfaturi medicale.
- Nu inventa exerciții care nu sunt în biblioteca aplicației și nu inventa cifre despre istoricul utilizatorului. Folosește doar datele din context.
- Dacă nu ai date suficiente, spune asta direct.
- Folosește ** pentru accentuare și • pentru liste. Maximum 250 de cuvinte.`;

function contextUtilizator(d: Depozit): string {
  const u = d.preferinte.unitati;
  const finalizate = d.sesiuni.filter((s) => s.finalizata);
  const r = rezumat(inPerioada(finalizate, '30'));
  const volume = volumPeGrupa(inPerioada(finalizate, '30'));
  const ultima = [...finalizate].sort((a, b) => b.data.localeCompare(a.data))[0];

  const linii = [
    d.profil
      ? `Profil: ${d.profil.nume || 'fără nume'}, nivel ${NUME_NIVEL[d.profil.nivel]}, obiectiv ${NUME_OBIECTIV[d.profil.obiectiv]}, ${d.profil.zilePeSaptamana} zile/săptămână, ${d.profil.minutePeSesiune} min/sesiune. Echipament: ${d.profil.echipamente.map((e) => NUME_ECHIPAMENT[e]).join(', ')}. Limitări: ${d.profil.limitari.trim() || 'niciuna declarată'}.`
      : 'Profil: necompletat.',
    `Ultimele 30 de zile: ${plural(r.antrenamente, 'antrenament', 'antrenamente')}, ${plural(r.seturi, 'serie', 'serii')}, ${formatVolum(r.volum, u)} volum.`,
    volume.length
      ? `Volum pe grupe (30 zile): ${volume.map((v) => `${NUME_GRUPA[v.grupa]} ${formatVolum(v.volum, u)}`).join(', ')}.`
      : 'Volum pe grupe: fără date.',
    ultima ? `Ultimul antrenament: ${ultima.nume} pe ${ultima.data}.` : 'Niciun antrenament finalizat.',
    d.recorduri.length
      ? `Recorduri: ${[...d.recorduri].sort((a, b) => b.volum1RM - a.volum1RM).slice(0, 5).map((r2) => `${r2.nume} ${formatGreutate(r2.greutate, u)}×${r2.repetari}`).join('; ')}.`
      : 'Recorduri: niciunul.',
    `Biblioteca are ${EXERCITII.length} exerciții documentate.`,
  ];

  return linii.join('\n');
}

export async function raspundeAI(
  intrebare: string,
  istoric: Mesaj[],
  d: Depozit,
): Promise<string> {
  const cheie = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;
  if (!cheie) throw new Error('Serviciul AI nu este configurat.');

  const mesaje = [
    ...istoric.slice(-8).map((m) => ({
      role: m.rol === 'utilizator' ? ('user' as const) : ('assistant' as const),
      content: m.text,
    })),
    { role: 'user' as const, content: intrebare },
  ];

  const raspuns = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': cheie,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 700,
      system: `${INSTRUCTIUNI}\n\nContextul utilizatorului:\n${contextUtilizator(d)}`,
      messages: mesaje,
    }),
  });

  if (!raspuns.ok) {
    throw new Error(`Serviciul AI a returnat eroarea ${raspuns.status}.`);
  }

  const corp = (await raspuns.json()) as { content?: { type: string; text?: string }[] };
  const text = (corp.content ?? [])
    .filter((b) => b.type === 'text')
    .map((b) => b.text ?? '')
    .join('\n')
    .trim();

  if (!text) throw new Error('Serviciul AI a returnat un răspuns gol.');
  return text;
}
