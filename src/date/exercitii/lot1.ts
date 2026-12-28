import { Exercitiu } from '../tipuri';

export const LOT1: Exercitiu[] = [
  {
    id: 'Barbell_Bench_Press_-_Medium_Grip',
    nume: 'Împins la piept cu bara',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: ['umeri', 'triceps'],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Barbell_Bench_Press_-_Medium_Grip/0.jpg', 'Barbell_Bench_Press_-_Medium_Grip/1.jpg'],
    pozitieInitiala:
      'Întins pe bancă dreaptă, bara ținută cu priză medie deasupra pieptului, brațele întinse și blocate.',
    pozitieFinala:
      'Bara coborâtă controlat până atinge ușor mijlocul pieptului, antebrațele verticale și coatele la aproximativ 45° față de trunchi.',
    pasi: [
      'Întinde-te pe bancă și prinde bara cu o priză puțin mai largă decât umerii.',
      'Scoate bara din suport și ține-o deasupra pieptului cu brațele întinse.',
      'Inspiră și coboară bara lent până atinge ușor mijlocul pieptului.',
      'După o pauză scurtă, împinge bara înapoi în sus, cu forță din piept, până întinzi complet brațele.',
      'Strânge pieptul o secundă în punctul de sus, apoi reia coborârea lentă.',
    ],
    tehnica:
      'Coborârea trebuie să dureze de aproximativ două ori mai mult decât împingerea. Ține omoplații strânși și lipiți de bancă pe toată durata mișcării, iar antebrațele perpendiculare pe podea în punctul de jos. Forța vine din piept, nu din umeri.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Desprinzi fesele de pe bancă pentru a ridica mai mult.',
      'Lași bara să cadă pe piept în loc să o controlezi.',
      'Duci coatele complet în lateral, la 90° față de trunchi, ceea ce suprasolicită umărul.',
      'Oprești mișcarea la jumătate și nu întinzi complet brațele sus.',
    ],
    siguranta:
      'Lucrează cu un partener sau cu suporturile de siguranță montate la înălțimea pieptului când folosești greutăți mari.',
    alternative: ['Dumbbell_Bench_Press', 'Machine_Bench_Press'],
  },
  {
    id: 'Incline_Dumbbell_Press',
    nume: 'Împins înclinat cu gantere',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: ['umeri', 'triceps'],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Incline_Dumbbell_Press/0.jpg', 'Incline_Dumbbell_Press/1.jpg'],
    pozitieInitiala:
      'Așezat pe banca înclinată, ganterele ținute la lățimea umerilor în dreptul pieptului sus, palmele orientate înainte.',
    pozitieFinala:
      'Ganterele împinse deasupra pieptului cu brațele întinse, coatele aproape blocate, pieptul sus contractat.',
    pasi: [
      'Așază-te pe banca înclinată cu ganterele sprijinite pe coapse, palmele față în față.',
      'Ajută-te de coapse și adu ganterele, pe rând, la nivelul umerilor.',
      'Rotește încheieturile astfel încât palmele să privească înainte.',
      'Expiră și împinge ganterele în sus, împingând din partea superioară a pieptului.',
      'Ține o secundă sus, apoi coboară greutatea lent până simți întinderea în piept.',
    ],
    tehnica:
      'Păstrează unghiul băncii între 30 și 45°, altfel efortul trece pe umeri. Coborârea trebuie să dureze de două ori mai mult decât împingerea și trebuie simțită în partea de sus a pieptului.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Folosești o bancă prea înclinată și lucrezi practic umerii.',
      'Lovești ganterele una de alta sus, pierzând tensiunea din piept.',
      'Cobori ganterele prea repede, fără control.',
      'Arcuiești excesiv spatele pentru a împinge mai multă greutate.',
    ],
    siguranta:
      'La final coboară ganterele pe coapse și apoi pe podea; nu le lăsa să cadă din poziția întinsă.',
    alternative: ['Barbell_Incline_Bench_Press_-_Medium_Grip', 'Dumbbell_Bench_Press'],
  },
  {
    id: 'Dumbbell_Bench_Press',
    nume: 'Împins la piept cu gantere',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: ['umeri', 'triceps'],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Dumbbell_Bench_Press/0.jpg', 'Dumbbell_Bench_Press/1.jpg'],
    pozitieInitiala:
      'Întins pe bancă dreaptă, ganterele în dreptul pieptului, brațul și antebrațul formând un unghi de 90°, palmele orientate înainte.',
    pozitieFinala:
      'Ganterele împinse deasupra pieptului cu brațele întinse, pieptul contractat.',
    pasi: [
      'Întinde-te pe bancă cu ganterele sprijinite pe coapse, palmele față în față.',
      'Ajută-te de coapse și adu ganterele, pe rând, la lățimea umerilor.',
      'Rotește încheieturile ca palmele să privească înainte, cu ganterele lângă piept.',
      'Expiră și împinge ganterele în sus, din piept, până întinzi brațele.',
      'Strânge pieptul o secundă sus, apoi coboară lent în poziția inițială.',
    ],
    tehnica:
      'Ganterele îți dau amplitudine mai mare decât bara, deci coboară până simți o întindere clară în piept, fără durere în umăr. Controlează coborârea pe un tempo de aproximativ două ori mai lent decât împingerea.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Cobori coatele mult sub nivelul băncii și forțezi articulația umărului.',
      'Duci ganterele spre cap în loc să le împingi vertical deasupra pieptului.',
      'Pierzi controlul ganterelor și le lași să se depărteze lateral.',
      'Nu strângi omoplații, astfel pieptul nu mai are bază stabilă.',
    ],
    siguranta:
      'Ridică și coboară ganterele folosind coapsele ca sprijin; nu le lua direct de pe podea din poziția culcat.',
    alternative: ['Barbell_Bench_Press_-_Medium_Grip', 'Machine_Bench_Press'],
  },
  {
    id: 'Decline_Dumbbell_Bench_Press',
    nume: 'Împins declinat cu gantere',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: ['umeri', 'triceps'],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Decline_Dumbbell_Bench_Press/0.jpg', 'Decline_Dumbbell_Bench_Press/1.jpg'],
    pozitieInitiala:
      'Întins pe banca declinată cu picioarele fixate, ganterele la lățimea umerilor în dreptul pieptului, palmele orientate înainte.',
    pozitieFinala:
      'Ganterele împinse deasupra pieptului cu brațele întinse, partea de jos a pieptului contractată.',
    pasi: [
      'Fixează-ți picioarele la capătul băncii declinate și întinde-te cu ganterele pe coapse.',
      'Adu ganterele în fața ta, la lățimea umerilor, și rotește palmele înainte.',
      'Coboară greutățile lent spre lateralele pieptului, menținând controlul.',
      'Expiră și împinge ganterele în sus folosind pieptul, până întinzi brațele.',
      'Strânge o secundă sus, apoi reia coborârea lentă.',
    ],
    tehnica:
      'Antebrațele rămân perpendiculare pe podea pe toată durata mișcării. Accentul cade pe fasciculul inferior al pieptului, iar coborârea trebuie să fie de cel puțin două ori mai lentă decât împingerea.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Nu îți fixezi picioarele și aluneci pe bancă.',
      'Cobori ganterele spre abdomen în loc de lateralele pieptului.',
      'Folosești un unghi de declin prea mare, ceea ce crește presiunea în cap.',
      'Împingi cu smucituri în loc de mișcare continuă.',
    ],
    siguranta:
      'Dacă simți amețeală sau presiune în cap din cauza poziției declinate, ridică-te lent și renunță la variantă.',
    alternative: ['Decline_Barbell_Bench_Press', 'Dips_-_Chest_Version'],
  },
  {
    id: 'Cable_Chest_Press',
    nume: 'Împins pentru piept la helcometru',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: ['umeri', 'triceps'],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Cable_Chest_Press/0.jpg', 'Cable_Chest_Press/1.jpg'],
    pozitieInitiala:
      'Așezat, mânerele ținute lângă piept, coatele îndoite la aproximativ 90° și brațele la circa 45° față de trunchi, pieptul sus.',
    pozitieFinala:
      'Brațele întinse complet în față, mânerele apropiate, omoplații încă strânși.',
    pasi: [
      'Alege greutatea, așază-te și prinde mânerele cu brațele lângă trunchi.',
      'Ridică pieptul și trage omoplații în spate și în jos.',
      'Expiră și întinde coatele, împingând mânerele drept în față până se apropie.',
      'Ține o secundă la întinderea completă, apoi revine lent, păstrând tensiunea în cablu.',
    ],
    tehnica:
      'Cablul menține tensiune constantă, deci nu lăsa greutatea să atingă stiva între repetări. Omoplații rămân strânși tot timpul, iar mișcarea se face strict pe orizontală, fără ridicarea umerilor.',
    respiratie: 'Inspiră la revenire, expiră la împingere.',
    greseli: [
      'Împingi cu umerii ridicați spre urechi.',
      'Desprinzi spatele de pe spătar și folosești elan din trunchi.',
      'Lași greutatea să cadă pe stivă la fiecare repetare.',
      'Întinzi coatele cu smucitură, blocându-le brusc.',
    ],
    siguranta:
      'Reglează scaunul astfel încât mânerele să fie la nivelul pieptului, ca să nu forțezi umărul în poziția de start.',
    alternative: ['Machine_Bench_Press', 'Dumbbell_Bench_Press'],
  },
  {
    id: 'Cable_Crossover',
    nume: 'Fluturări la helcometru (crossover)',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: ['umeri'],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Cable_Crossover/0.jpg', 'Cable_Crossover/1.jpg'],
    pozitieInitiala:
      'În picioare, un pas în față între cele două scripeți de sus, trunchiul ușor aplecat, brațele apropiate în fața pieptului.',
    pozitieFinala:
      'Brațele deschise larg în lateral, într-un arc amplu, cu coatele ușor îndoite și pieptul întins.',
    pasi: [
      'Pune scripeții în poziția de sus, alege greutatea și prinde câte un mâner în fiecare mână.',
      'Fă un pas în față și apleacă ușor trunchiul din șolduri, cu brațele apropiate în fața ta.',
      'Inspiră și deschide brațele în lateral, într-un arc larg, până simți întinderea în piept.',
      'Expiră și adu brațele înapoi pe același traseu, strângând pieptul în punctul final.',
      'Ține o secundă contracția și reia mișcarea.',
    ],
    tehnica:
      'Păstrează coatele ușor îndoite și fixe; mișcarea are loc doar din articulația umărului. Trunchiul rămâne nemișcat, iar contracția trebuie simțită la mijlocul pieptului, nu în brațe.',
    respiratie: 'Inspiră când deschizi brațele, expiră când le aduci împreună.',
    greseli: [
      'Îndoi și întinzi coatele, transformând exercițiul într-un împins.',
      'Te balansezi cu tot corpul pentru a trage cablurile.',
      'Deschizi brațele prea mult și suprasolicitezi umărul.',
      'Folosești greutate prea mare și pierzi arcul de mișcare.',
    ],
    siguranta:
      'Menține o ușoară îndoire a coatelor pe tot parcursul mișcării ca să nu încarci tendonul bicepsului.',
    alternative: ['Dumbbell_Flyes', 'Butterfly'],
  },
  {
    id: 'Dumbbell_Flyes',
    nume: 'Fluturări cu gantere pe bancă',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: [],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Dumbbell_Flyes/0.jpg', 'Dumbbell_Flyes/1.jpg'],
    pozitieInitiala:
      'Întins pe bancă dreaptă, ganterele deasupra pieptului la lățimea umerilor, palmele față în față, coatele ușor îndoite.',
    pozitieFinala:
      'Brațele deschise larg în lateral, la nivelul băncii, coatele ușor îndoite și pieptul întins.',
    pasi: [
      'Întinde-te pe bancă cu ganterele sprijinite pe coapse, palmele față în față.',
      'Ridică ganterele deasupra pieptului, cu palmele față în față, oprindu-te chiar înainte de blocarea coatelor.',
      'Inspiră și coboară brațele în lateral, într-un arc larg, până simți întinderea în piept.',
      'Expiră și adu brațele înapoi pe același traseu, strângând pieptul.',
      'Ține o secundă contracția sus și repetă.',
    ],
    tehnica:
      'Coatele rămân ușor îndoite și fixe; singura articulație care lucrează este umărul. Oprește coborârea la nivelul băncii, nu mai jos, și nu lovi ganterele una de alta sus ca să nu pierzi tensiunea.',
    respiratie: 'Inspiră la deschiderea brațelor, expiră la apropierea lor.',
    greseli: [
      'Îndoi coatele și împingi greutatea în loc să faci un arc.',
      'Cobori prea mult brațele și forțezi capsula umărului.',
      'Folosești gantere prea grele și pierzi controlul traseului.',
      'Ridici fesele de pe bancă pentru a ajuta mișcarea.',
    ],
    siguranta:
      'Alege o greutate cu care poți controla coborârea pe tot arcul; umărul e vulnerabil în această poziție întinsă.',
    alternative: ['Cable_Crossover', 'Butterfly'],
  },
  {
    id: 'Pushups',
    nume: 'Flotări',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: ['umeri', 'triceps'],
    echipament: 'corp',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Pushups/0.jpg', 'Pushups/1.jpg'],
    pozitieInitiala:
      'În sprijin pe palme, mâinile puțin mai late decât umerii, corpul în linie dreaptă de la ceafă la călcâie, brațele întinse.',
    pozitieFinala:
      'Corpul coborât până când pieptul ajunge aproape de podea, coatele îndoite și apropiate de trunchi.',
    pasi: [
      'Așază palmele pe podea, puțin mai late decât umerii, și întinde corpul în sprijin.',
      'Încordează abdomenul și fesierii ca să ții corpul în linie dreaptă.',
      'Inspiră și coboară controlat până când pieptul ajunge aproape de podea.',
      'Expiră și împinge-te înapoi în sus, strângând pieptul la final.',
    ],
    tehnica:
      'Corpul trebuie să rămână o linie dreaptă; coatele se îndoaie spre spate la aproximativ 45° față de trunchi, nu complet în lateral. Coboară până aproape de podea pentru amplitudine completă.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Lași șoldurile să cadă și curbezi spatele.',
      'Ridici fundul în sus, scurtând mișcarea.',
      'Cobori doar câțiva centimetri în loc să mergi aproape de podea.',
      'Duci coatele complet în lateral și încarci umărul.',
    ],
    siguranta:
      'Dacă nu poți menține corpul drept, fă flotări cu mâinile pe o suprafață înălțată până câștigi forță.',
    alternative: ['Incline_Push-Up', 'Dumbbell_Bench_Press'],
  },
  {
    id: 'Incline_Push-Up',
    nume: 'Flotări cu mâinile pe bancă',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: ['umeri', 'triceps'],
    echipament: 'corp',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Incline_Push-Up/0.jpg', 'Incline_Push-Up/1.jpg'],
    pozitieInitiala:
      'Sprijin pe marginea băncii cu mâinile puțin mai late decât umerii, corpul întins în linie dreaptă, brațele întinse.',
    pozitieFinala:
      'Pieptul coborât până aproape de marginea băncii, coatele îndoite, corpul în continuare drept.',
    pasi: [
      'Stai în fața unei bănci stabile și pune palmele pe margine, puțin mai late decât umerii.',
      'Du picioarele în spate până corpul formează o linie dreaptă, cu brațele perpendiculare pe trunchi.',
      'Inspiră și îndoaie coatele, coborând pieptul spre marginea băncii.',
      'Expiră și împinge-te înapoi până întinzi complet brațele.',
    ],
    tehnica:
      'Cu cât banca e mai înaltă, cu atât mișcarea e mai ușoară, deci folosește înălțimea ca să reglezi dificultatea. Abdomenul rămâne încordat, iar corpul nu se îndoaie din șolduri.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Îndoi corpul din șolduri în loc să îl ții drept.',
      'Folosești o bancă instabilă care alunecă.',
      'Cobori prea puțin și nu atingi amplitudinea completă.',
      'Împingi doar din triceps, cu coatele lipite de trunchi, și pierzi lucrul pe piept.',
    ],
    siguranta:
      'Verifică stabilitatea băncii sau a platformei înainte de a-ți pune greutatea pe ea.',
    alternative: ['Pushups', 'Machine_Bench_Press'],
  },
  {
    id: 'Dips_-_Chest_Version',
    nume: 'Paralele pentru piept',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: ['umeri', 'triceps'],
    echipament: 'altele',
    nivel: 'intermediar',
    mecanica: 'compus',
    poze: ['Dips_-_Chest_Version/0.jpg', 'Dips_-_Chest_Version/1.jpg'],
    pozitieInitiala:
      'Susținut în sprijin pe barele paralele cu brațele întinse și blocate, corpul suspendat deasupra barelor.',
    pozitieFinala:
      'Corpul coborât cu trunchiul aplecat în față circa 30°, coatele depărtate ușor în lateral și pieptul întins.',
    pasi: [
      'Urcă-te la barele paralele și susține-ți corpul cu brațele întinse.',
      'Inspiră și coboară lent, aplecând trunchiul în față cu aproximativ 30° și depărtând ușor coatele.',
      'Oprește-te când simți o întindere ușoară în piept.',
      'Expiră și împinge-te înapoi în sus folosind pieptul, strângându-l o secundă sus.',
    ],
    tehnica:
      'Aplecarea trunchiului în față este cea care mută efortul de pe triceps pe piept. Coboară doar până simți întinderea, nu până la limita maximă a umărului.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Ții trunchiul vertical și lucrezi tricepsul în loc de piept.',
      'Cobori prea adânc și forțezi articulația umărului.',
      'Te balansezi cu picioarele pentru a câștiga elan.',
      'Ridici umerii spre urechi în punctul de jos în loc să îi ții în jos.',
    ],
    siguranta:
      'Dacă simți durere în partea din față a umărului, redu amplitudinea sau treci temporar la flotări.',
    alternative: ['Decline_Dumbbell_Bench_Press', 'Pushups'],
  },
  {
    id: 'Machine_Bench_Press',
    nume: 'Împins la piept la aparat',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: ['umeri', 'triceps'],
    echipament: 'aparat',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Machine_Bench_Press/0.jpg', 'Machine_Bench_Press/1.jpg'],
    pozitieInitiala:
      'Așezat la aparat, mânerele prinse cu palmele în jos și brațele întinse în față, spatele lipit de spătar.',
    pozitieFinala:
      'Mânerele aduse înapoi lângă piept, coatele la nivelul umerilor și brațele paralele cu podeaua.',
    pasi: [
      'Așază-te la aparatul de împins pentru piept și alege greutatea.',
      'Apasă pedala de asistență ca să aduci mânerele în față și prinde-le cu palmele în jos.',
      'Ridică coatele până brațele ajung paralele cu podeaua, lateral față de trunchi.',
      'Inspiră și adu mânerele spre tine, controlat.',
      'Expiră și împinge mânerele în față, contractând pieptul, apoi ține o secundă înainte de a reveni.',
    ],
    tehnica:
      'Reglează scaunul astfel încât mânerele să fie la nivelul mijlocului pieptului. Spatele rămâne lipit de spătar, iar coatele nu coboară sub nivelul umerilor la revenire.',
    respiratie: 'Inspiră la revenire, expiră la împingere.',
    greseli: [
      'Scaun reglat prea jos sau prea sus, ceea ce schimbă unghiul de lucru.',
      'Desprinzi spatele de pe spătar ca să împingi mai mult.',
      'Blochezi brusc coatele la finalul împingerii.',
      'Lași greutatea să cadă pe stivă între repetări.',
    ],
    siguranta:
      'La final apasă din nou pedala de asistență și lasă mânerele să revină lent în poziția inițială.',
    alternative: ['Barbell_Bench_Press_-_Medium_Grip', 'Cable_Chest_Press'],
  },
  {
    id: 'Barbell_Incline_Bench_Press_-_Medium_Grip',
    nume: 'Împins înclinat cu bara',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: ['umeri', 'triceps'],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: [
      'Barbell_Incline_Bench_Press_-_Medium_Grip/0.jpg',
      'Barbell_Incline_Bench_Press_-_Medium_Grip/1.jpg',
    ],
    pozitieInitiala:
      'Întins pe banca înclinată, bara ținută cu priză medie deasupra pieptului, brațele întinse și blocate.',
    pozitieFinala:
      'Bara coborâtă controlat până atinge partea superioară a pieptului, antebrațele verticale.',
    pasi: [
      'Întinde-te pe banca înclinată și prinde bara cu o priză medie, puțin mai largă decât umerii.',
      'Scoate bara din suport și ține-o deasupra pieptului cu brațele întinse.',
      'Inspiră și coboară bara lent până simți atingerea pe pieptul sus.',
      'După o pauză de o secundă, expiră și împinge bara în sus din piept, până întinzi brațele.',
      'Strânge pieptul o secundă sus, apoi reia coborârea lentă.',
    ],
    tehnica:
      'Coborârea trebuie să fie de cel puțin două ori mai lentă decât împingerea. Bara coboară pe claviculă, nu pe mijlocul pieptului, iar omoplații rămân strânși pe bancă.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Cobori bara prea jos, spre mijlocul pieptului, și pierzi accentul pe pieptul sus.',
      'Ridici fesele de pe bancă pentru a transforma mișcarea într-un împins plat.',
      'Lași bara să ricoșeze din piept.',
      'Folosești o înclinare prea mare și muți efortul pe umeri.',
    ],
    siguranta:
      'Pune bara la loc în suport cu atenție după ultima repetare și lucrează cu un partener la greutăți mari.',
    alternative: ['Incline_Dumbbell_Press', 'Barbell_Bench_Press_-_Medium_Grip'],
  },
  {
    id: 'Butterfly',
    nume: 'Fluturări la aparat (butterfly)',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: [],
    echipament: 'aparat',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Butterfly/0.jpg', 'Butterfly/1.jpg'],
    pozitieInitiala:
      'Așezat la aparat cu spatele lipit de spătar, mânerele prinse cu brațele deschise în lateral, paralele cu podeaua.',
    pozitieFinala: 'Mânerele apropiate în fața pieptului, pieptul strâns la mijloc.',
    pasi: [
      'Așază-te la aparat cu spatele lipit de pernă și reglează înălțimea scaunului.',
      'Prinde mânerele cu brațele paralele cu podeaua.',
      'Expiră și apropie mânerele lent, strângând pieptul la mijloc.',
      'Ține contracția o secundă.',
      'Inspiră și revine lent până simți pieptul complet întins.',
    ],
    tehnica:
      'Brațele rămân la nivelul umerilor, paralele cu podeaua; dacă sunt mai sus sau mai jos, efortul trece pe umeri. Revenirea controlată, cu întindere completă, este partea care dezvoltă pieptul.',
    respiratie: 'Inspiră la deschidere, expiră la apropierea mânerelor.',
    greseli: [
      'Scaun reglat greșit, cu brațele deasupra nivelului umerilor.',
      'Apropii mânerele cu smucituri în loc de mișcare lentă.',
      'Desprinzi spatele de pe spătar.',
      'Oprești revenirea la jumătate și pierzi întinderea pieptului.',
    ],
    siguranta:
      'Nu forța deschiderea dincolo de punctul în care simți o întindere confortabilă în piept.',
    alternative: ['Cable_Crossover', 'Dumbbell_Flyes'],
  },
  {
    id: 'Decline_Barbell_Bench_Press',
    nume: 'Împins declinat cu bara',
    grupa: 'piept',
    muschiPrimari: ['piept'],
    muschiSecundari: ['umeri', 'triceps'],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Decline_Barbell_Bench_Press/0.jpg', 'Decline_Barbell_Bench_Press/1.jpg'],
    pozitieInitiala:
      'Întins pe banca declinată cu picioarele fixate, bara ținută cu priză medie deasupra pieptului, brațele întinse și perpendiculare pe podea.',
    pozitieFinala:
      'Bara coborâtă până atinge partea inferioară a pieptului, coatele îndoite și antebrațele verticale.',
    pasi: [
      'Fixează-ți picioarele la capătul băncii declinate și întinde-te lent pe bancă.',
      'Prinde bara cu priză medie, scoate-o din suport și ține-o întinsă deasupra pieptului.',
      'Inspiră și coboară bara lent până simți atingerea pe pieptul de jos.',
      'După o pauză de o secundă, expiră și împinge bara în sus din piept.',
      'Strânge pieptul o secundă sus, apoi reia coborârea lentă.',
    ],
    tehnica:
      'Coborârea durează de cel puțin două ori mai mult decât împingerea. Accentul cade pe fasciculul inferior al pieptului, iar antebrațele rămân verticale pe toată mișcarea.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Îți iei singur bara din suport în poziție declinată, cu risc pentru umăr.',
      'Nu îți fixezi picioarele și aluneci spre capătul de jos al băncii.',
      'Lași bara să ricoșeze din piept.',
      'Cobori bara spre abdomen în loc de pieptul de jos.',
    ],
    siguranta:
      'Cere unui partener să îți dea bara din suport și să ți-o preia la final; poziția declinată face preluarea singur dificilă.',
    alternative: ['Decline_Dumbbell_Bench_Press', 'Dips_-_Chest_Version'],
  },
  {
    id: 'Pullups',
    nume: 'Tracțiuni la bară cu priză pronată',
    grupa: 'spate',
    muschiPrimari: ['spate'],
    muschiSecundari: ['biceps'],
    echipament: 'corp',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Pullups/0.jpg', 'Pullups/1.jpg'],
    pozitieInitiala:
      'Atârnat de bară cu palmele orientate înainte, brațele întinse, trunchiul lăsat ușor pe spate și pieptul scos.',
    pozitieFinala:
      'Corpul tras în sus până bara ajunge în dreptul pieptului sus, umerii și coatele duse în jos și în spate.',
    pasi: [
      'Prinde bara cu palmele orientate înainte, la lățimea aleasă a prizei.',
      'Lasă-te atârnat cu brațele întinse, înclină trunchiul ușor pe spate și scoate pieptul.',
      'Expiră și trage-te în sus ducând umerii și coatele în jos și în spate, până bara ajunge în dreptul pieptului sus.',
      'Strânge mușchii spatelui o secundă în punctul de sus.',
      'Inspiră și coboară lent până brațele sunt complet întinse și dorsalii întinși.',
    ],
    tehnica:
      'Tragerea pornește din omoplați, nu din brațe. Priza largă accentuează lățimea dorsalilor, cea medie sau îngustă implică mai mult brațele. Antebrațele doar țin bara, nu trag.',
    respiratie: 'Expiră la tragere, inspiră la coborâre.',
    greseli: [
      'Te balansezi din picioare pentru a câștiga elan.',
      'Cobori doar pe jumătate și nu întinzi complet brațele.',
      'Tragi cu bărbia înainte în loc să duci pieptul spre bară.',
      'Ridici umerii spre urechi în poziția atârnată, fără să activezi omoplații.',
    ],
    siguranta:
      'Dacă nu poți executa o repetare completă, folosește o bandă elastică sau aparatul cu asistență în loc să te smucești.',
    alternative: ['Chin-Up', 'Wide-Grip_Lat_Pulldown'],
  },
  {
    id: 'Wide-Grip_Lat_Pulldown',
    nume: 'Tracțiuni la helcometru cu priză largă',
    grupa: 'spate',
    muschiPrimari: ['spate'],
    muschiSecundari: ['biceps', 'umeri'],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Wide-Grip_Lat_Pulldown/0.jpg', 'Wide-Grip_Lat_Pulldown/1.jpg'],
    pozitieInitiala:
      'Așezat la helcometru cu coapsele fixate sub perne, bara prinsă larg, brațele întinse deasupra capului, trunchiul înclinat pe spate circa 30°.',
    pozitieFinala:
      'Bara trasă până atinge pieptul sus, coatele duse în jos și în spate, omoplații strânși.',
    pasi: [
      'Așază-te la helcometru și reglează perna pentru coapse la înălțimea ta.',
      'Prinde bara cu palmele înainte, la o distanță mai mare decât lățimea umerilor.',
      'Cu brațele întinse, înclină trunchiul pe spate aproximativ 30° și scoate pieptul.',
      'Expiră și trage bara în jos până atinge pieptul sus, ducând coatele în jos și în spate.',
      'Strânge omoplații o secundă, apoi inspiră și lasă bara să urce lent până brațele sunt complet întinse.',
    ],
    tehnica:
      'Trunchiul rămâne fix, se mișcă doar brațele. Gândește-te că duci coatele spre buzunare, nu că tragi bara cu mâinile, iar contracția trebuie simțită în dorsali.',
    respiratie: 'Expiră la tragere, inspiră la revenire.',
    greseli: [
      'Tragi bara la ceafă, în spatele capului, ceea ce forțează umărul.',
      'Te lași mult pe spate și transformi mișcarea în ramat cu elan din trunchi.',
      'Tragi cu antebrațele și obosești bicepsul înaintea spatelui.',
      'Lași bara să urce brusc, fără control.',
    ],
    siguranta:
      'Trage bara întotdeauna în față, spre piept, nu la ceafă, și nu lăsa greutatea să te ridice de pe scaun.',
    alternative: ['Pullups', 'Close-Grip_Front_Lat_Pulldown'],
  },
  {
    id: 'Bent_Over_Barbell_Row',
    nume: 'Ramat cu bara aplecat',
    grupa: 'spate',
    muschiPrimari: ['spate'],
    muschiSecundari: ['biceps', 'umeri'],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Bent_Over_Barbell_Row/0.jpg', 'Bent_Over_Barbell_Row/1.jpg'],
    pozitieInitiala:
      'Aplecat din șolduri cu spatele drept și trunchiul aproape paralel cu podeaua, genunchii ușor îndoiți, bara atârnând cu brațele întinse perpendicular pe podea.',
    pozitieFinala:
      'Bara trasă până la abdomen, coatele aproape de trunchi și omoplații strânși.',
    pasi: [
      'Prinde bara cu palmele în jos, la lățimea umerilor.',
      'Îndoaie ușor genunchii și apleacă trunchiul din șolduri, cu spatele drept, până e aproape paralel cu podeaua.',
      'Ține capul ridicat și lasă bara să atârne cu brațele întinse.',
      'Expiră și trage bara spre abdomen, cu coatele aproape de corp.',
      'Strânge mușchii spatelui o secundă sus, apoi inspiră și coboară bara lent.',
    ],
    tehnica:
      'Trunchiul rămâne complet nemișcat; dacă se ridică la fiecare repetare, greutatea e prea mare. Antebrațele doar țin bara, tragerea vine din coate și omoplați.',
    respiratie: 'Expiră la tragere, inspiră la coborâre.',
    greseli: [
      'Rotunjești spatele, ceea ce încarcă periculos coloana lombară.',
      'Te ridici cu trunchiul la fiecare repetare pentru a da elan.',
      'Tragi bara spre piept în loc de abdomen, depărtând coatele în lateral.',
      'Lași bara să cadă liber în jos, fără fază excentrică controlată.',
    ],
    siguranta:
      'Menține spatele drept și abdomenul încordat; dacă nu poți ține poziția, scade greutatea sau sprijină pieptul pe o bancă.',
    alternative: ['Reverse_Grip_Bent-Over_Rows', 'One-Arm_Dumbbell_Row', 'Seated_Cable_Rows'],
  },
  {
    id: 'One-Arm_Dumbbell_Row',
    nume: 'Ramat cu gantera la o mână',
    grupa: 'spate',
    muschiPrimari: ['spate'],
    muschiSecundari: ['biceps', 'umeri'],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['One-Arm_Dumbbell_Row/0.jpg', 'One-Arm_Dumbbell_Row/1.jpg'],
    pozitieInitiala:
      'Cu un genunchi și o mână sprijinite pe bancă, trunchiul paralel cu podeaua și spatele drept, gantera ținută cu brațul întins, palma spre trunchi.',
    pozitieFinala:
      'Gantera trasă până în dreptul coastelor, cotul aproape de trunchi și omoplatul strâns.',
    pasi: [
      'Pune un genunchi și palma aceleiași părți pe bancă, pentru sprijin.',
      'Apleacă trunchiul până e paralel cu podeaua, cu spatele drept, și ia gantera cu mâna liberă.',
      'Expiră și trage gantera drept în sus, spre lateralul pieptului, ținând brațul aproape de corp.',
      'Strânge mușchii spatelui o secundă în punctul de sus.',
      'Inspiră și coboară gantera controlat până brațul e complet întins.',
      'Repetă numărul stabilit de repetări, apoi schimbă partea.',
    ],
    tehnica:
      'Trunchiul rămâne nemișcat, fără rotație; dacă te răsucești ca să ridici greutatea, ai luat o ganteră prea grea. Tragerea se simte în dorsal, nu în braț.',
    respiratie: 'Expiră la tragere, inspiră la coborâre.',
    greseli: [
      'Rotești trunchiul la fiecare repetare pentru a ajuta mișcarea.',
      'Tragi gantera cu cotul depărtat în lateral.',
      'Rotunjești spatele în loc să îl ții drept.',
      'Scurtezi coborârea și nu întinzi complet brațul.',
    ],
    siguranta:
      'Sprijină-te ferm pe bancă și păstrează zona lombară neutră pe toată durata seriei.',
    alternative: ['Bent_Over_Barbell_Row', 'Seated_Cable_Rows'],
  },
  {
    id: 'Seated_Cable_Rows',
    nume: 'Ramat la helcometru orizontal',
    grupa: 'spate',
    muschiPrimari: ['spate'],
    muschiSecundari: ['biceps', 'umeri'],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Seated_Cable_Rows/0.jpg', 'Seated_Cable_Rows/1.jpg'],
    pozitieInitiala:
      'Așezat cu tălpile pe suport și genunchii ușor îndoiți, trunchiul la 90° față de picioare, brațele întinse în față ținând mânerul, dorsalii întinși.',
    pozitieFinala:
      'Mânerul tras până atinge abdomenul, coatele lipite de trunchi, pieptul scos și omoplații strânși.',
    pasi: [
      'Așază-te la aparat, pune tălpile pe platformă și ține genunchii ușor îndoiți.',
      'Apleacă-te în față păstrând spatele drept și prinde mânerul în V.',
      'Revino cu trunchiul la verticală, cu brațele întinse și pieptul scos.',
      'Expiră și trage mânerul spre abdomen, cu brațele aproape de corp, până atinge burta.',
      'Strânge spatele o secundă, apoi inspiră și revino lent în poziția inițială.',
    ],
    tehnica:
      'Trunchiul rămâne vertical; nu te legăna înainte și înapoi. Caută contracția între omoplați în punctul final și întinderea completă a dorsalilor la revenire, fără să rotunjești spatele.',
    respiratie: 'Expiră la tragere, inspiră la revenire.',
    greseli: [
      'Te balansezi din trunchi pentru a mișca greutatea.',
      'Rotunjești spatele când revii în față.',
      'Tragi mânerul spre piept, cu coatele în lateral.',
      'Blochezi complet genunchii.',
    ],
    siguranta:
      'Păstrează genunchii ușor îndoiți și spatele neutru ca să nu încarci discurile lombare.',
    alternative: ['Bent_Over_Barbell_Row', 'Lying_T-Bar_Row'],
  },
  {
    id: 'Lying_T-Bar_Row',
    nume: 'Ramat la T-bar cu pieptul sprijinit',
    grupa: 'spate',
    muschiPrimari: ['spate'],
    muschiSecundari: ['biceps'],
    echipament: 'aparat',
    nivel: 'intermediar',
    mecanica: 'compus',
    poze: ['Lying_T-Bar_Row/0.jpg', 'Lying_T-Bar_Row/1.jpg'],
    pozitieInitiala:
      'Întins cu fața în jos pe perna aparatului, pieptul sus la marginea pernei, mânerele prinse cu brațele întinse.',
    pozitieFinala:
      'Greutatea trasă în sus până mânerele ajung lângă trunchi, coatele aproape de corp și omoplații strânși.',
    pasi: [
      'Încarcă aparatul și reglează înălțimea astfel încât pieptul sus să ajungă la marginea pernei.',
      'Întinde-te cu fața în jos pe pernă și prinde mânerele cu priza aleasă.',
      'Ridică bara din suport și întinde brațele complet.',
      'Expiră și trage greutatea în sus, strângând spatele în punctul de sus.',
      'Inspiră și coboară lent până brațele sunt din nou întinse.',
    ],
    tehnica:
      'Ține brațele cât mai aproape de trunchi ca să implici dorsalii, nu umerii. Pieptul rămâne lipit de pernă pe toată mișcarea, iar bicepsul doar asistă.',
    respiratie: 'Expiră la tragere, inspiră la coborâre.',
    greseli: [
      'Desprinzi pieptul de pe pernă ca să ridici mai mult.',
      'Tragi cu bicepsul în loc de spate.',
      'Scurtezi coborârea și nu întinzi complet brațele.',
      'Reglezi greșit înălțimea și ajungi cu gâtul în pernă.',
    ],
    siguranta:
      'Nu te ridica de pe pernă în timpul seriei; dacă nu mai poți trage controlat, oprește seria.',
    alternative: ['Bent_Over_Barbell_Row', 'Seated_Cable_Rows'],
  },
  {
    id: 'Chin-Up',
    nume: 'Tracțiuni cu priză supinată',
    grupa: 'spate',
    muschiPrimari: ['spate'],
    muschiSecundari: ['biceps', 'antebrate'],
    echipament: 'corp',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Chin-Up/0.jpg', 'Chin-Up/1.jpg'],
    pozitieInitiala:
      'Atârnat de bară cu palmele spre tine și priză mai îngustă decât umerii, brațele întinse, trunchiul drept și pieptul scos.',
    pozitieFinala:
      'Corpul tras în sus până capul ajunge la nivelul barei, coatele aproape de trunchi și bicepsul contractat.',
    pasi: [
      'Prinde bara cu palmele orientate spre tine, la o distanță mai mică decât lățimea umerilor.',
      'Lasă-te atârnat cu brațele întinse, ține trunchiul cât mai drept și scoate pieptul.',
      'Expiră și trage-te în sus până capul ajunge în dreptul barei, ținând coatele aproape de corp.',
      'Strânge bicepsul și spatele o secundă în punctul de sus.',
      'Inspiră și coboară lent până brațele sunt complet întinse.',
    ],
    tehnica:
      'Trunchiul ținut drept mută accentul pe biceps, iar o ușoară lăsare pe spate implică mai mult dorsalii. Doar brațele se mișcă; trunchiul nu se balansează.',
    respiratie: 'Expiră la tragere, inspiră la coborâre.',
    greseli: [
      'Dai din picioare pentru a câștiga elan.',
      'Cobori doar pe jumătate și nu întinzi brațele.',
      'Depărtezi coatele în lateral în loc să le ții lângă corp.',
      'Împingi bărbia peste bară, forțând gâtul, în loc să ridici pieptul.',
    ],
    siguranta:
      'Folosește o bandă elastică sau aparatul cu asistență dacă nu poți executa repetări complete controlat.',
    alternative: ['Pullups', 'Close-Grip_Front_Lat_Pulldown'],
  },
  {
    id: 'Close-Grip_Front_Lat_Pulldown',
    nume: 'Tracțiuni la helcometru cu priză îngustă',
    grupa: 'spate',
    muschiPrimari: ['spate'],
    muschiSecundari: ['biceps', 'umeri'],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Close-Grip_Front_Lat_Pulldown/0.jpg', 'Close-Grip_Front_Lat_Pulldown/1.jpg'],
    pozitieInitiala:
      'Așezat la helcometru cu coapsele fixate sub perne, bara prinsă cu priză îngustă, brațele întinse deasupra capului, trunchiul înclinat pe spate circa 30°.',
    pozitieFinala:
      'Bara trasă până atinge pieptul sus, coatele duse în jos pe lângă trunchi, omoplații strânși.',
    pasi: [
      'Așază-te la helcometru și reglează perna pentru coapse la înălțimea ta.',
      'Prinde bara cu palmele înainte, la o distanță mai mică decât lățimea umerilor.',
      'Cu brațele întinse, înclină trunchiul pe spate aproximativ 30° și scoate pieptul.',
      'Expiră și trage bara în jos până atinge pieptul sus, ducând coatele în jos și în spate.',
      'Strânge omoplații o secundă, apoi inspiră și lasă bara să urce lent până la întinderea completă a dorsalilor.',
    ],
    tehnica:
      'Priza îngustă dă amplitudine mai mare și accentuează partea de jos a dorsalilor. Trunchiul rămâne fix, iar antebrațele doar țin bara.',
    respiratie: 'Expiră la tragere, inspiră la revenire.',
    greseli: [
      'Te lași mult pe spate și tragi cu elan din trunchi.',
      'Tragi cu mâinile și obosești bicepsul înaintea spatelui.',
      'Oprești tragerea departe de piept.',
      'Lași greutatea să urce brusc la revenire.',
    ],
    siguranta:
      'Fixează bine coapsele sub perne ca greutatea să nu te ridice de pe scaun.',
    alternative: ['Wide-Grip_Lat_Pulldown', 'Chin-Up'],
  },
  {
    id: 'Straight-Arm_Pulldown',
    nume: 'Tracțiuni la helcometru cu brațele întinse',
    grupa: 'spate',
    muschiPrimari: ['spate'],
    muschiSecundari: [],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Straight-Arm_Pulldown/0.jpg', 'Straight-Arm_Pulldown/1.jpg'],
    pozitieInitiala:
      'În picioare, la un pas de aparat, trunchiul aplecat din șolduri circa 30°, bara ținută deasupra capului cu brațele întinse și coatele ușor îndoite.',
    pozitieFinala:
      'Bara trasă în jos până lângă coapse, brațele rămânând întinse, dorsalii contractați.',
    pasi: [
      'Prinde bara de la scripetele de sus cu o priză mai largă decât umerii, palmele în jos.',
      'Fă doi pași în spate și apleacă trunchiul din șolduri cu aproximativ 30°, cu brațele întinse în față.',
      'Încordează dorsalii, apoi expiră și trage bara în jos până ajunge lângă coapse, fără să îndoi coatele.',
      'Ține o secundă contracția jos.',
      'Inspiră și revino lent cu brațele sus, în poziția inițială.',
    ],
    tehnica:
      'Coatele rămân întinse, cu o ușoară îndoire fixă; mișcarea are loc doar din umăr. Dacă îndoi coatele, exercițiul devine extensie de triceps și pierzi lucrul pe dorsali.',
    respiratie: 'Expiră la tragerea în jos, inspiră la revenire.',
    greseli: [
      'Îndoi coatele și transformi mișcarea într-un pushdown pentru triceps.',
      'Te ridici cu trunchiul în timpul tragerii.',
      'Stai prea aproape de aparat și pierzi amplitudinea de sus.',
      'Folosești greutate prea mare și tragi cu tot corpul.',
    ],
    siguranta:
      'Păstrează spatele drept în aplecare și abdomenul încordat ca să protejezi zona lombară.',
    alternative: ['Rope_Straight-Arm_Pulldown', 'Wide-Grip_Lat_Pulldown'],
  },
  {
    id: 'Inverted_Row',
    nume: 'Ramat orizontal la bara joasă',
    grupa: 'spate',
    muschiPrimari: ['spate'],
    muschiSecundari: [],
    echipament: 'altele',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Inverted_Row/0.jpg', 'Inverted_Row/1.jpg'],
    pozitieInitiala:
      'Atârnat sub bară cu călcâiele pe podea, corpul întins în linie dreaptă și brațele complet întinse, priză mai largă decât umerii.',
    pozitieFinala:
      'Corpul tras în sus până pieptul ajunge aproape de bară, coatele îndoite și omoplații strânși.',
    pasi: [
      'Fixează o bară într-un rack la înălțimea taliei sau folosește un Smith machine.',
      'Prinde bara cu o priză mai largă decât umerii și așază-te atârnat sub ea, cu corpul drept și călcâiele pe podea.',
      'Expiră și îndoaie coatele, trăgând pieptul spre bară și strângând omoplații.',
      'Ține o secundă în punctul de sus.',
      'Inspiră și coboară controlat până brațele sunt din nou întinse.',
    ],
    tehnica:
      'Corpul rămâne o linie dreaptă de la umeri la călcâie, cu fesierii încordați. Cu cât bara e mai joasă, cu atât exercițiul e mai greu, deci reglează înălțimea după forța ta.',
    respiratie: 'Expiră la tragere, inspiră la coborâre.',
    greseli: [
      'Lași șoldurile să cadă și pierzi linia corpului.',
      'Tragi doar cu brațele, fără să strângi omoplații.',
      'Oprești tragerea departe de bară.',
      'Împingi cu picioarele pentru a câștiga elan.',
    ],
    siguranta:
      'Verifică dacă bara e bine fixată în suporturi înainte de a-ți lăsa greutatea pe ea.',
    alternative: ['Seated_Cable_Rows', 'Bent_Over_Barbell_Row'],
  },
  {
    id: 'Reverse_Grip_Bent-Over_Rows',
    nume: 'Ramat cu bara aplecat, priză supinată',
    grupa: 'spate',
    muschiPrimari: ['spate'],
    muschiSecundari: ['biceps', 'umeri'],
    echipament: 'bara',
    nivel: 'intermediar',
    mecanica: 'compus',
    poze: ['Reverse_Grip_Bent-Over_Rows/0.jpg', 'Reverse_Grip_Bent-Over_Rows/1.jpg'],
    pozitieInitiala:
      'Aplecat din șolduri cu spatele drept și trunchiul aproape paralel cu podeaua, genunchii ușor îndoiți, bara ținută cu palmele în sus și brațele întinse.',
    pozitieFinala:
      'Bara trasă până la abdomen, coatele lipite de trunchi și omoplații strânși.',
    pasi: [
      'Stai drept ținând bara cu palmele orientate în sus.',
      'Îndoaie ușor genunchii și apleacă trunchiul din șolduri, cu spatele drept, până e aproape paralel cu podeaua.',
      'Expiră și trage bara spre abdomen, ținând coatele aproape de corp.',
      'Strânge mușchii spatelui o secundă în punctul de sus.',
      'Inspiră și coboară bara lent până brațele sunt complet întinse.',
    ],
    tehnica:
      'Priza supinată duce coatele natural lângă trunchi și accentuează partea de jos a dorsalilor. Trunchiul rămâne nemișcat, iar antebrațele doar susțin bara.',
    respiratie: 'Expiră la tragere, inspiră la coborâre.',
    greseli: [
      'Rotunjești spatele în aplecare.',
      'Te ridici cu trunchiul la fiecare repetare.',
      'Tragi cu bicepsul în loc de spate.',
      'Folosești o priză prea largă, care forțează încheieturile.',
    ],
    siguranta:
      'Dacă simți disconfort în încheieturi sau în cotul bicepsului, folosește o bară EZ sau revino la priza pronată.',
    alternative: ['Bent_Over_Barbell_Row', 'One-Arm_Dumbbell_Row'],
  },
  {
    id: 'Rope_Straight-Arm_Pulldown',
    nume: 'Tracțiuni la coardă cu brațele întinse',
    grupa: 'spate',
    muschiPrimari: ['spate'],
    muschiSecundari: [],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Rope_Straight-Arm_Pulldown/0.jpg', 'Rope_Straight-Arm_Pulldown/1.jpg'],
    pozitieInitiala:
      'În picioare, la un pas de scripetele de sus, cu picioarele decalate, trunchiul aplecat din șolduri și brațele întinse în sus, ținând coarda.',
    pozitieFinala:
      'Coarda trasă în jos până lângă coapse, brațele întinse și dorsalii contractați.',
    pasi: [
      'Prinde coarda de la scripetele de sus cu ambele mâini și fă câțiva pași în spate.',
      'Pune picioarele decalate și apleacă trunchiul din șolduri, cu spatele drept și brațele întinse în față și în sus.',
      'Expiră și, cu brațele întinse, trage coarda în jos până ajunge lângă coapse.',
      'Ține o secundă jos, strângând dorsalii.',
      'Inspiră și revino în poziția inițială fără a lăsa greutatea să se sprijine pe stivă.',
    ],
    tehnica:
      'Coarda permite depărtarea mâinilor la finalul mișcării, ceea ce adâncește contracția dorsalilor. Coatele rămân întinse, iar mișcarea pornește strict din umăr.',
    respiratie: 'Expiră la tragerea în jos, inspiră la revenire.',
    greseli: [
      'Îndoi coatele și lucrezi tricepsul.',
      'Te îndrepți din trunchi în timpul tragerii.',
      'Lași greutatea să atingă stiva între repetări și pierzi tensiunea.',
      'Ridici umerii spre urechi la revenire.',
    ],
    siguranta:
      'Păstrează spatele drept și genunchii ușor îndoiți ca să nu încarci zona lombară.',
    alternative: ['Straight-Arm_Pulldown', 'Wide-Grip_Lat_Pulldown'],
  },
  {
    id: 'Standing_Military_Press',
    nume: 'Împins deasupra capului cu bara',
    grupa: 'umeri',
    muschiPrimari: ['umeri'],
    muschiSecundari: ['triceps'],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Standing_Military_Press/0.jpg', 'Standing_Military_Press/1.jpg'],
    pozitieInitiala:
      'În picioare cu tălpile la lățimea umerilor, bara împinsă deasupra capului cu brațele întinse, ușor în fața liniei capului.',
    pozitieFinala:
      'Bara coborâtă controlat până la nivelul claviculei, coatele sub bară și trunchiul drept.',
    pasi: [
      'Așază bara în rack la nivelul pieptului și prinde-o cu palmele înainte, puțin mai larg decât umerii.',
      'Îndoaie ușor genunchii, sprijină bara pe clavicule și scoate-o din rack, apoi fă un pas în spate cu tălpile la lățimea umerilor.',
      'Împinge bara deasupra capului până întinzi complet brațele.',
      'Inspiră și coboară bara lent până la clavicule.',
      'Expiră și împinge bara înapoi în sus, în poziția inițială.',
    ],
    tehnica:
      'Încordează abdomenul și fesierii ca să nu arcuiești spatele. Bara urcă pe o linie verticală, trecând pe lângă bărbie, iar capul se retrage ușor ca să îi facă loc.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Arcuiești puternic spatele și transformi mișcarea într-un împins înclinat.',
      'Împingi bara în față, în loc de traiectorie verticală.',
      'Te ajuți de genunchi la fiecare repetare, fără să fie un push press asumat.',
      'Cobori bara la ceafă, forțând umărul.',
    ],
    siguranta:
      'Pornește cu bara goală pentru încălzire și păstrează zona lombară neutră; dacă spatele începe să se arcuiască, oprește seria.',
    alternative: ['Seated_Dumbbell_Press', 'Machine_Shoulder_Military_Press'],
  },
  {
    id: 'Dumbbell_Shoulder_Press',
    nume: 'Împins deasupra capului cu gantere',
    grupa: 'umeri',
    muschiPrimari: ['umeri'],
    muschiSecundari: ['triceps'],
    echipament: 'gantere',
    nivel: 'intermediar',
    mecanica: 'compus',
    poze: ['Dumbbell_Shoulder_Press/0.jpg', 'Dumbbell_Shoulder_Press/1.jpg'],
    pozitieInitiala:
      'Așezat pe bancă cu spătar, ganterele ținute la nivelul umerilor cu palmele orientate înainte și coatele îndoite.',
    pozitieFinala:
      'Ganterele împinse deasupra capului cu brațele întinse, apropiate sus, trunchiul lipit de spătar.',
    pasi: [
      'Așază-te pe banca cu spătar cu ganterele sprijinite pe coapse.',
      'Ajută-te de coapse și ridică ganterele, pe rând, la nivelul umerilor.',
      'Rotește încheieturile ca palmele să privească înainte.',
      'Expiră și împinge ganterele în sus până se apropie deasupra capului.',
      'După o pauză scurtă, inspiră și coboară lent greutățile la nivelul umerilor.',
    ],
    tehnica:
      'Coboară până când coatele ajung puțin sub nivelul umerilor, nu mai jos. Spatele rămâne lipit de spătar, iar ganterele urcă pe o traiectorie aproape verticală.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Cobori ganterele prea mult și forțezi capsula umărului.',
      'Desprinzi spatele de pe spătar și arcuiești lombarul.',
      'Lovești ganterele una de alta sus și pierzi tensiunea.',
      'Împingi cu smucituri, fără control în faza de coborâre.',
    ],
    siguranta:
      'Adu ganterele în poziția de start folosind coapsele și coboară-le tot așa la final, ca să nu forțezi umerii.',
    alternative: ['Seated_Dumbbell_Press', 'Standing_Military_Press', 'Machine_Shoulder_Military_Press'],
  },
  {
    id: 'Side_Lateral_Raise',
    nume: 'Fluturări laterale cu gantere',
    grupa: 'umeri',
    muschiPrimari: ['umeri'],
    muschiSecundari: [],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Side_Lateral_Raise/0.jpg', 'Side_Lateral_Raise/1.jpg'],
    pozitieInitiala:
      'În picioare cu trunchiul drept, ganterele ținute pe lângă corp cu brațele întinse și palmele spre coapse.',
    pozitieFinala:
      'Brațele ridicate lateral până la nivelul umerilor, paralele cu podeaua, coatele ușor îndoite.',
    pasi: [
      'Stai drept, cu o ganteră în fiecare mână pe lângă corp, palmele spre coapse.',
      'Fără să balansezi trunchiul, ridică ganterele lateral cu coatele ușor îndoite.',
      'Înclină ușor mâinile în față, ca și cum ai turna apă dintr-un pahar, și urcă până brațele sunt paralele cu podeaua.',
      'Ține o secundă sus, apoi coboară ganterele lent în poziția inițială.',
    ],
    tehnica:
      'Oprește-te la nivelul umerilor; peste această înălțime intră trapezul. Coatele conduc mișcarea, nu palmele, iar coborârea trebuie frânată, nu lăsată liberă.',
    respiratie: 'Expiră la ridicare, inspiră la coborâre.',
    greseli: [
      'Te balansezi din trunchi pentru a arunca greutatea în sus.',
      'Ridici ganterele peste nivelul umerilor și transferi efortul pe trapez.',
      'Ridici umerii spre urechi în timpul mișcării.',
      'Folosești gantere prea grele și îndoi mult coatele.',
    ],
    siguranta:
      'Alege o greutate cu care poți controla și coborârea; umărul e vulnerabil la mișcări smucite în plan lateral.',
    alternative: ['Upright_Barbell_Row', 'Standing_Dumbbell_Upright_Row'],
  },
  {
    id: 'Front_Dumbbell_Raise',
    nume: 'Ridicări frontale cu gantere',
    grupa: 'umeri',
    muschiPrimari: ['umeri'],
    muschiSecundari: [],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Front_Dumbbell_Raise/0.jpg', 'Front_Dumbbell_Raise/1.jpg'],
    pozitieInitiala:
      'În picioare cu trunchiul drept, ganterele ținute în fața coapselor cu brațele întinse și palmele spre coapse.',
    pozitieFinala:
      'Un braț ridicat în față, puțin peste nivelul umărului, cu palma în jos, celălalt braț coborât lângă coapsă.',
    pasi: [
      'Stai drept, cu o ganteră în fiecare mână în fața coapselor, palmele spre corp.',
      'Fără să balansezi trunchiul, ridică gantera din mâna stângă în față, cu cotul ușor îndoit și palma în jos.',
      'Urcă până brațul trece puțin de linia orizontală, apoi ține o secundă sus.',
      'Coboară gantera lent și, în același timp, ridic-o pe cealaltă.',
      'Continuă alternativ până completezi repetările pentru fiecare braț.',
    ],
    tehnica:
      'Palmele rămân orientate în jos pe toată mișcarea, iar trunchiul nu se leagănă. Oprește-te puțin peste orizontală; mai sus intervine trapezul.',
    respiratie: 'Expiră la ridicare, inspiră la coborâre.',
    greseli: [
      'Te apleci pe spate pentru a arunca gantera în sus.',
      'Îndoi mult cotul și scurtezi brațul de pârghie.',
      'Ridici ganterele mult deasupra capului.',
      'Lași gantera să cadă liber la coborâre.',
    ],
    siguranta:
      'Încordează abdomenul ca să nu compensezi din zona lombară și folosește greutăți moderate.',
    alternative: ['Side_Lateral_Raise', 'Standing_Military_Press'],
  },
  {
    id: 'Reverse_Flyes',
    nume: 'Fluturări pentru deltoidul posterior pe bancă înclinată',
    grupa: 'umeri',
    muschiPrimari: ['umeri'],
    muschiSecundari: [],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Reverse_Flyes/0.jpg', 'Reverse_Flyes/1.jpg'],
    pozitieInitiala:
      'Întins cu pieptul pe banca înclinată, brațele întinse în jos, perpendiculare pe suprafața băncii, ganterele cu palmele față în față.',
    pozitieFinala:
      'Brațele deschise lateral până la nivelul umerilor, paralele cu podeaua, omoplații strânși.',
    pasi: [
      'Întinde-te cu pieptul și abdomenul sprijinite pe banca înclinată, cu o ganteră în fiecare mână.',
      'Lasă brațele întinse în jos, perpendiculare pe bancă, cu palmele față în față.',
      'Păstrând coatele ușor îndoite, expiră și deschide brațele lateral, în arc.',
      'Ridică brațele până ajung paralele cu podeaua și strânge omoplații.',
      'Inspiră și coboară ganterele lent în poziția inițială.',
    ],
    tehnica:
      'Mișcarea trebuie simțită în spatele umărului și între omoplați, nu în brațe. Coatele rămân fixe, ușor îndoite, iar pieptul nu se desprinde de pe bancă.',
    respiratie: 'Expiră la deschiderea brațelor, inspiră la coborâre.',
    greseli: [
      'Folosești gantere prea grele și tragi cu spatele în loc de umeri.',
      'Desprinzi pieptul de pe bancă pentru a da elan.',
      'Îndoi și întinzi coatele, transformând mișcarea într-un ramat.',
      'Ridici brațele mult peste nivelul umerilor.',
    ],
    siguranta:
      'Ține capul în prelungirea coloanei și nu îl ridica brusc în timpul seriei.',
    alternative: ['Cable_Rear_Delt_Fly', 'Face_Pull'],
  },
  {
    id: 'Arnold_Dumbbell_Press',
    nume: 'Împins Arnold cu gantere',
    grupa: 'umeri',
    muschiPrimari: ['umeri'],
    muschiSecundari: ['triceps'],
    echipament: 'gantere',
    nivel: 'intermediar',
    mecanica: 'compus',
    poze: ['Arnold_Dumbbell_Press/0.jpg', 'Arnold_Dumbbell_Press/1.jpg'],
    pozitieInitiala:
      'Așezat pe bancă cu spătar, ganterele ținute în fața pieptului sus, palmele spre corp și coatele îndoite lângă trunchi.',
    pozitieFinala:
      'Ganterele împinse deasupra capului cu brațele întinse și palmele orientate înainte.',
    pasi: [
      'Așază-te pe banca cu spătar și ține ganterele în fața pieptului sus, cu palmele spre tine.',
      'Începe să ridici ganterele rotind simultan palmele până privesc înainte.',
      'Expiră și continuă împingerea până brațele sunt întinse deasupra capului.',
      'Ține o secundă sus.',
      'Inspiră și coboară ganterele rotind palmele înapoi spre tine, în poziția inițială.',
    ],
    tehnica:
      'Rotația și împingerea se fac continuu, ca o singură mișcare, nu în doi timpi. Brațul stâng se rotește în sens antiorar, cel drept în sens orar, iar trunchiul rămâne lipit de spătar.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Faci rotația separat de împingere și pierzi fluiditatea mișcării.',
      'Folosești greutăți prea mari și forțezi umărul în rotație.',
      'Arcuiești spatele pentru a ajuta împingerea.',
      'Cobori prea jos, sub nivelul pieptului.',
    ],
    siguranta:
      'Începe cu greutăți mici pentru că rotația pune presiune suplimentară pe articulația umărului.',
    alternative: ['Seated_Dumbbell_Press', 'Dumbbell_Shoulder_Press'],
  },
  {
    id: 'Upright_Barbell_Row',
    nume: 'Ramat la bărbie cu bara',
    grupa: 'umeri',
    muschiPrimari: ['umeri'],
    muschiSecundari: ['trapez'],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Upright_Barbell_Row/0.jpg', 'Upright_Barbell_Row/1.jpg'],
    pozitieInitiala:
      'În picioare cu spatele drept, bara ținută cu palmele în jos la o priză puțin mai îngustă decât umerii, sprijinită pe coapse, brațele aproape întinse.',
    pozitieFinala:
      'Bara trasă în sus, aproape de corp, până aproape de bărbie, coatele ridicate deasupra nivelului antebrațelor.',
    pasi: [
      'Prinde bara cu palmele în jos, la o priză puțin mai îngustă decât lățimea umerilor.',
      'Stai drept, cu bara sprijinită pe coapse și coatele ușor îndoite.',
      'Expiră și trage bara în sus, ridicând coatele în lateral și în sus, cu bara aproape de corp.',
      'Continuă până bara ajunge aproape de bărbie și ține o secundă sus.',
      'Inspiră și coboară bara lent în poziția inițială.',
    ],
    tehnica:
      'Coatele conduc mișcarea și trebuie să rămână mereu mai sus decât antebrațele. Trunchiul rămâne nemișcat, iar bara urcă lipită de corp.',
    respiratie: 'Expiră la tragere, inspiră la coborâre.',
    greseli: [
      'Folosești o priză prea îngustă, ceea ce irită articulația umărului.',
      'Te balansezi din trunchi pentru a ridica bara.',
      'Lași coatele sub nivelul mâinilor și tragi cu bicepsul.',
      'Depărtezi bara de corp pe traseu.',
    ],
    siguranta:
      'Dacă simți ciupitură sau durere în umăr, oprește tragerea la nivelul pieptului sau înlocuiește exercițiul cu fluturări laterale.',
    alternative: ['Standing_Dumbbell_Upright_Row', 'Upright_Cable_Row'],
  },
  {
    id: 'Standing_Dumbbell_Upright_Row',
    nume: 'Ramat la bărbie cu gantere',
    grupa: 'umeri',
    muschiPrimari: ['trapez'],
    muschiSecundari: ['biceps', 'umeri'],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Standing_Dumbbell_Upright_Row/0.jpg', 'Standing_Dumbbell_Upright_Row/1.jpg'],
    pozitieInitiala:
      'În picioare cu spatele drept, ganterele ținute cu palmele în jos în fața coapselor, la o distanță puțin mai mică decât lățimea umerilor.',
    pozitieFinala:
      'Ganterele trase în sus, aproape de corp, până aproape de bărbie, coatele ridicate deasupra antebrațelor.',
    pasi: [
      'Ia câte o ganteră în fiecare mână, cu palmele orientate spre corp, sprijinite pe coapse.',
      'Stai drept, cu brațele aproape întinse și coatele ușor îndoite.',
      'Expiră și trage ganterele în sus pe lângă corp, ridicând coatele în lateral.',
      'Urcă până ganterele ajung aproape de bărbie și ține o secundă sus.',
      'Inspiră și coboară ganterele lent în poziția inițială.',
    ],
    tehnica:
      'Coatele rămân mereu mai sus decât antebrațele și conduc toată mișcarea. Ganterele îți permit un traseu mai natural decât bara, deci lasă-le să urce aproape de corp fără să forțezi.',
    respiratie: 'Expiră la tragere, inspiră la coborâre.',
    greseli: [
      'Tragi cu bicepsul, îndoind coatele înainte de a le ridica.',
      'Te legeni din trunchi pentru a câștiga elan.',
      'Depărtezi ganterele de corp și pierzi tensiunea pe trapez și umeri.',
      'Urci prea sus și ridici umerii spre urechi cu forță.',
    ],
    siguranta:
      'Oprește mișcarea la înălțimea la care umărul rămâne fără disconfort; nu forța amplitudinea maximă.',
    alternative: ['Upright_Barbell_Row', 'Upright_Cable_Row'],
  },
  {
    id: 'Face_Pull',
    nume: 'Tracțiuni spre față la helcometru',
    grupa: 'umeri',
    muschiPrimari: ['umeri'],
    muschiSecundari: ['spate'],
    echipament: 'cablu',
    nivel: 'intermediar',
    mecanica: 'compus',
    poze: ['Face_Pull/0.jpg', 'Face_Pull/1.jpg'],
    pozitieInitiala:
      'În picioare, cu fața la scripetele de sus, coarda ținută cu ambele mâini și brațele întinse în față, la nivelul feței.',
    pozitieFinala:
      'Coarda trasă până în dreptul feței, cu mâinile depărtate de o parte și de alta a capului, brațele paralele cu podeaua și omoplații strânși.',
    pasi: [
      'Prinde coarda sau mânerele duble de la scripetele de sus și fă un pas în spate, cu brațele întinse.',
      'Expiră și trage greutatea direct spre față, depărtând mâinile pe măsură ce tragi.',
      'Menține brațele paralele cu podeaua și strânge omoplații în punctul final.',
      'Inspiră și revino controlat în poziția inițială, păstrând tensiunea în cablu.',
    ],
    tehnica:
      'Coatele rămân la nivelul umerilor, nu coboară spre trunchi. Rotația externă a umerilor la final este esențială; fără ea, exercițiul devine un ramat obișnuit.',
    respiratie: 'Expiră la tragere, inspiră la revenire.',
    greseli: [
      'Cobori coatele și tragi ca la ramat, pierzând lucrul pe deltoidul posterior.',
      'Folosești greutate prea mare și te lași pe spate.',
      'Nu depărtezi mâinile la final și ratezi rotația externă.',
      'Reglezi scripetele prea jos, sub nivelul feței.',
    ],
    siguranta:
      'Lucrează cu greutăți moderate; acest exercițiu are rol de echilibrare a umărului, nu de record de forță.',
    alternative: ['Cable_Rear_Delt_Fly', 'Reverse_Flyes'],
  },
  {
    id: 'Machine_Shoulder_Military_Press',
    nume: 'Împins deasupra capului la aparat',
    grupa: 'umeri',
    muschiPrimari: ['umeri'],
    muschiSecundari: ['triceps'],
    echipament: 'aparat',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Machine_Shoulder_Military_Press/0.jpg', 'Machine_Shoulder_Military_Press/1.jpg'],
    pozitieInitiala:
      'Așezat la aparat cu spatele lipit de spătar, mânerele prinse lateral, coatele îndoite și în linie cu trunchiul.',
    pozitieFinala:
      'Mânerele împinse deasupra capului cu brațele întinse complet.',
    pasi: [
      'Așază-te la aparatul de împins pentru umeri și alege greutatea.',
      'Prinde mânerele din lateral, cu coatele îndoite și aliniate cu trunchiul.',
      'Expiră și împinge mânerele în sus până întinzi complet brațele.',
      'Ține contracția o secundă sus.',
      'Inspiră și coboară mânerele lent în poziția inițială.',
    ],
    tehnica:
      'Reglează scaunul astfel încât mânerele să pornească de la nivelul umerilor. Spatele rămâne lipit de spătar, iar coatele nu coboară mult sub nivelul umerilor.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Scaun reglat prea jos, ceea ce te obligă să pornești din poziție forțată pentru umăr.',
      'Desprinzi spatele de pe spătar.',
      'Blochezi brusc coatele sus.',
      'Lași greutatea să cadă pe stivă între repetări.',
    ],
    siguranta:
      'Verifică reglajul scaunului înainte de prima repetare; un unghi greșit încarcă inutil articulația umărului.',
    alternative: ['Seated_Dumbbell_Press', 'Standing_Military_Press'],
  },
  {
    id: 'Seated_Dumbbell_Press',
    nume: 'Împins deasupra capului cu gantere, așezat',
    grupa: 'umeri',
    muschiPrimari: ['umeri'],
    muschiSecundari: ['triceps'],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Seated_Dumbbell_Press/0.jpg', 'Seated_Dumbbell_Press/1.jpg'],
    pozitieInitiala:
      'Așezat pe bancă cu spătar, ganterele ținute la nivelul umerilor cu palmele orientate înainte.',
    pozitieFinala:
      'Ganterele împinse deasupra capului cu brațele întinse, apropiate în punctul de sus.',
    pasi: [
      'Așază-te pe banca cu spătar cu ganterele sprijinite pe coapse.',
      'Ajută-te de coapse și adu ganterele, pe rând, la nivelul umerilor.',
      'Rotește încheieturile ca palmele să privească înainte.',
      'Expiră și împinge ganterele în sus până se apropie deasupra capului.',
      'După o pauză de o secundă, inspiră și coboară lent în poziția inițială.',
    ],
    tehnica:
      'Varianta așezată elimină elanul din picioare, deci umerii lucrează mai izolat. Coboară până coatele ajung puțin sub nivelul umerilor și ține trunchiul lipit de spătar.',
    respiratie: 'Inspiră la coborâre, expiră la împingere.',
    greseli: [
      'Arcuiești spatele desprinzându-l de pe spătar.',
      'Cobori ganterele prea mult și forțezi umărul.',
      'Împingi ganterele în față în loc de traiectorie verticală.',
      'Lovești ganterele una de alta sus și pierzi tensiunea.',
    ],
    siguranta:
      'Ridică și coboară ganterele cu ajutorul coapselor; nu le smuci direct de la nivelul umerilor.',
    alternative: ['Dumbbell_Shoulder_Press', 'Machine_Shoulder_Military_Press'],
  },
  {
    id: 'Cable_Rear_Delt_Fly',
    nume: 'Fluturări pentru deltoidul posterior la helcometru',
    grupa: 'umeri',
    muschiPrimari: ['umeri'],
    muschiSecundari: [],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Cable_Rear_Delt_Fly/0.jpg', 'Cable_Rear_Delt_Fly/1.jpg'],
    pozitieInitiala:
      'În picioare între cei doi scripeți de sus, cablurile încrucișate în fața corpului, mâna dreaptă pe mânerul din stânga și invers, brațele întinse.',
    pozitieFinala:
      'Brațele deschise larg în lateral și ușor spre spate, întinse, la nivelul umerilor, cu omoplații strânși.',
    pasi: [
      'Reglează scripeții deasupra nivelului capului și alege greutatea.',
      'Prinde mânerul din stânga cu mâna dreaptă și pe cel din dreapta cu mâna stângă, încrucișându-le în fața ta.',
      'Expiră și deschide brațele în lateral și spre spate, păstrându-le întinse.',
      'Ține o secundă la finalul mișcării, strângând omoplații.',
      'Inspiră și revino controlat în poziția inițială.',
    ],
    tehnica:
      'Brațele rămân întinse pe tot parcursul; mișcarea vine strict din umăr. Efortul trebuie simțit în spatele umărului, iar revenirea se face frânat, fără ca greutatea să tragă brațele înainte.',
    respiratie: 'Expiră la deschiderea brațelor, inspiră la revenire.',
    greseli: [
      'Îndoi coatele și transformi mișcarea într-un ramat.',
      'Folosești greutate prea mare și compensezi cu trunchiul.',
      'Ridici umerii spre urechi în timpul deschiderii.',
      'Lași cablurile să te tragă înapoi fără control.',
    ],
    siguranta:
      'Păstrează picioarele ușor depărtate și abdomenul încordat ca să stai stabil între cele două cabluri.',
    alternative: ['Reverse_Flyes', 'Face_Pull'],
  },
];
