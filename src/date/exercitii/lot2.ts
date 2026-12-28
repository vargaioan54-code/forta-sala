import { Exercitiu } from '../tipuri';

export const LOT2: Exercitiu[] = [
  {
    id: 'Barbell_Curl',
    nume: 'Flexii pentru biceps cu bara',
    grupa: 'biceps',
    muschiPrimari: ['biceps'],
    muschiSecundari: ['antebrate'],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Barbell_Curl/0.jpg', 'Barbell_Curl/1.jpg'],
    pozitieInitiala:
      'În picioare, trunchiul drept, bara ținută cu priză supinație la lățimea umerilor, brațele întinse în jos și coatele lipite de trunchi.',
    pozitieFinala:
      'Bara ridicată până la nivelul umerilor, bicepșii complet contractați, coatele rămase în același loc lângă coaste.',
    pasi: [
      'Stai în picioare cu trunchiul drept și prinde bara cu palmele în sus, la lățimea umerilor.',
      'Ține brațele nemișcate de la umăr și ridică bara flexând doar antebrațele.',
      'Continuă până bara ajunge la nivelul umerilor și bicepșii sunt complet contractați; ține o secundă și strânge.',
      'Coboară bara controlat până la poziția inițială.',
    ],
    tehnica:
      'Doar antebrațul se mișcă — umărul și cotul rămân pe loc. Coborârea trebuie să dureze de aproximativ două ori mai mult decât ridicarea, altfel pierzi partea cea mai utilă a exercițiului.',
    respiratie: 'Expiră la ridicarea barei, inspiră la coborâre.',
    greseli: [
      'Împingi șoldurile în față și folosești avânt din trunchi ca să pornești bara.',
      'Duci coatele înainte la final, iar efortul trece pe umeri.',
      'Lași bara să cadă liber la coborâre, fără control excentric.',
    ],
    siguranta:
      'Nu hiperextinde coatele la coborâre — oprește-te cu brațele aproape întinse, nu blocate.',
    alternative: ['EZ-Bar_Curl', 'Dumbbell_Alternate_Bicep_Curl', 'Preacher_Curl'],
  },
  {
    id: 'Dumbbell_Alternate_Bicep_Curl',
    nume: 'Flexii pentru biceps cu gantere, alternativ',
    grupa: 'biceps',
    muschiPrimari: ['biceps'],
    muschiSecundari: ['antebrate'],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: [
      'Dumbbell_Alternate_Bicep_Curl/0.jpg',
      'Dumbbell_Alternate_Bicep_Curl/1.jpg',
    ],
    pozitieInitiala:
      'În picioare, trunchiul drept, câte o ganteră în fiecare mână cu brațele întinse pe lângă corp și palmele orientate spre coapse.',
    pozitieFinala:
      'O ganteră ridicată la nivelul umărului cu palma rotită în sus, bicepsul contractat, celălalt braț întins pe lângă corp.',
    pasi: [
      'Stai în picioare cu brațele întinse pe lângă corp și palmele spre coapse.',
      'Ridică gantera dreaptă rotind palma în sus pe parcursul mișcării, până ajunge la nivelul umărului.',
      'Ține o secundă în contracție și strânge bicepsul.',
      'Coboară controlat gantera, rotind palma înapoi spre coapsă.',
      'Repetă cu brațul stâng — cele două ridicări înseamnă o repetare.',
    ],
    tehnica:
      'Rotația palmei (supinația) adaugă contracție în plus la biceps, deci fă-o treptat, nu dintr-o mișcare bruscă la final. Brațul de sus rămâne lipit de trunchi; se mișcă doar antebrațul.',
    respiratie: 'Expiră în timp ce ridici gantera, inspiră la coborâre.',
    greseli: [
      'Legeni trunchiul în stânga și dreapta ca să ajuți ridicarea.',
      'Rotești palma abia la final, în loc să supinezi pe tot parcursul.',
      'Nu cobori gantera complet și lucrezi doar pe jumătate de amplitudine.',
    ],
    siguranta:
      'Alege o greutate cu care poți opri mișcarea în orice punct; dacă trebuie să te arcuiești pe spate, e prea mare.',
    alternative: ['Hammer_Curls', 'Incline_Dumbbell_Curl', 'Barbell_Curl'],
  },
  {
    id: 'Hammer_Curls',
    nume: 'Flexii tip ciocan cu gantere',
    grupa: 'biceps',
    muschiPrimari: ['biceps'],
    muschiSecundari: [],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Hammer_Curls/0.jpg', 'Hammer_Curls/1.jpg'],
    pozitieInitiala:
      'În picioare, trunchiul drept, câte o ganteră în fiecare mână cu brațele întinse și palmele orientate spre trunchi (priză neutră).',
    pozitieFinala:
      'Ganterele ridicate la nivelul umerilor, palmele tot față în față, coatele fixe lângă coaste.',
    pasi: [
      'Stai în picioare cu ganterele în mâini, brațele întinse și coatele lipite de trunchi.',
      'Ține palmele orientate una spre cealaltă pe tot parcursul mișcării.',
      'Ridică ganterele până la nivelul umerilor și strânge bicepșii scurt în punctul de sus.',
      'Coboară controlat până brațele sunt din nou întinse.',
    ],
    tehnica:
      'Priza neutră mută o parte din efort pe brahial și pe antebraț, ceea ce îngroașă brațul. Nu roti palmele deloc — dacă le rotești, exercițiul devine o flexie obișnuită.',
    respiratie: 'Expiră la ridicare, inspiră la coborâre.',
    greseli: [
      'Ridici ambele gantere cu un impuls din genunchi.',
      'Lași coatele să plece în spate la final, scurtând cursa.',
      'Rotești ușor palmele și pierzi avantajul prizei neutre.',
    ],
    siguranta:
      'Ține umerii trași în jos și spatele neutru; dacă apare durere în încheietură, verifică să nu fi rotit palma.',
    alternative: ['Dumbbell_Alternate_Bicep_Curl', 'Reverse_Barbell_Curl', 'Barbell_Curl'],
  },
  {
    id: 'Preacher_Curl',
    nume: 'Flexii pentru biceps la pupitru (banca Scott)',
    grupa: 'biceps',
    muschiPrimari: ['biceps'],
    muschiSecundari: [],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Preacher_Curl/0.jpg', 'Preacher_Curl/1.jpg'],
    pozitieInitiala:
      'Așezat la banca Scott, pieptul și brațele sprijinite pe pernă, bara EZ ținută cu priză interioară la nivelul umerilor.',
    pozitieFinala:
      'Brațele complet întinse pe pernă, bara coborâtă, bicepșii în întindere maximă.',
    pasi: [
      'Așază-te la banca Scott cu pieptul lipit de pernă și brațele sprijinite complet pe suprafața înclinată.',
      'Prinde bara EZ de mânerele interioare, cu palmele în sus și ușor înclinate spre interior.',
      'Coboară lent bara până brațul este întins și bicepsul complet întins.',
      'Ridică bara folosind bicepșii, până ajunge la nivelul umerilor, și strânge o secundă.',
    ],
    tehnica:
      'Banca elimină orice avânt, deci poți simți bicepsul izolat — dar tocmai de aceea partea de jos e vulnerabilă. Coboară lent și nu lăsa greutatea să te tragă brusc în întindere.',
    respiratie: 'Inspiră la coborârea barei, expiră la ridicare.',
    greseli: [
      'Ridici fundul de pe scaun ca să împingi bara cu tot corpul.',
      'Cobori bara prea repede și smucești cotul în poziția întinsă.',
      'Desprinzi pieptul de pernă și transformi mișcarea într-o flexie din picioare.',
    ],
    siguranta:
      'Folosește greutăți moderate și cere ajutor pentru a prelua bara — tendonul bicepsului e cel mai expus în poziția întinsă.',
    alternative: ['Spider_Curl', 'Barbell_Curl', 'Concentration_Curls'],
  },
  {
    id: 'Concentration_Curls',
    nume: 'Flexii cu concentrare, pe coapsă',
    grupa: 'biceps',
    muschiPrimari: ['biceps'],
    muschiSecundari: ['antebrate'],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Concentration_Curls/0.jpg', 'Concentration_Curls/1.jpg'],
    pozitieInitiala:
      'Așezat pe bancă cu picioarele depărtate, cotul sprijinit pe interiorul coapsei, brațul întins în jos și palma orientată înainte.',
    pozitieFinala:
      'Gantera ridicată aproape de umăr, bicepsul complet contractat, cotul rămas lipit de coapsă.',
    pasi: [
      'Așază-te pe o bancă plată, cu picioarele depărtate și tălpile pe podea.',
      'Ia gantera cu mâna dreaptă și sprijină partea din spate a brațului pe interiorul coapsei drepte.',
      'Rotește palma înainte și lasă brațul întins, cu gantera la câțiva centimetri de podea.',
      'Ridică gantera spre umăr fără să legeni trunchiul și fă o scurtă pauză sus.',
      'Coboară controlat, apoi repetă pe brațul stâng.',
    ],
    tehnica:
      'Sprijinul pe coapsă blochează complet umărul, așa că simți vârful contracției mai clar decât la orice altă flexie. Mișcă doar antebrațul și nu împinge cu coapsa.',
    respiratie: 'Expiră la ridicarea ganterei, inspiră la coborâre.',
    greseli: [
      'Împingi cu coapsa în cot ca să pornești gantera.',
      'Rotești trunchiul spre braț pe măsură ce obosești.',
      'Oprești coborârea la jumătate și nu mai întinzi brațul complet.',
    ],
    siguranta:
      'Ține spatele drept, nu cocoșat, și coboară gantera pe podea la final — nu o lăsa să cadă.',
    alternative: ['Dumbbell_Alternate_Bicep_Curl', 'Preacher_Curl', 'Incline_Dumbbell_Curl'],
  },
  {
    id: 'High_Cable_Curls',
    nume: 'Flexii pentru biceps la helcometru înalt',
    grupa: 'biceps',
    muschiPrimari: ['biceps'],
    muschiSecundari: [],
    echipament: 'cablu',
    nivel: 'intermediar',
    mecanica: 'compus',
    poze: ['High_Cable_Curls/0.jpg', 'High_Cable_Curls/1.jpg'],
    pozitieInitiala:
      'În picioare între două scripeți înalți, câte un mâner în fiecare mână, brațele întinse lateral și paralele cu podeaua, palmele spre tine.',
    pozitieFinala:
      'Mânerele trase până lângă urechi, coatele rămase la înălțimea umerilor, bicepșii contractați complet.',
    pasi: [
      'Așază-te între doi scripeți înalți și prinde câte un mâner cu fiecare mână.',
      'Ridică brațele lateral până sunt paralele cu podeaua, cu palmele orientate spre tine.',
      'Trage mânerele spre cap până ajung lângă urechi, contractând bicepșii.',
      'Ține o secundă în punctul de sus, apoi revino lent cu brațele întinse.',
    ],
    tehnica:
      'Coatele rămân fixe în plan orizontal — singura articulație care se mișcă este cotul. Poziția cu brațul ridicat scurtează bicepsul de la început, deci greutatea trebuie să fie mică.',
    respiratie: 'Expiră când tragi mânerele spre urechi, inspiră la revenire.',
    greseli: [
      'Lași coatele să coboare și transformi mișcarea într-o tracțiune de spate.',
      'Te apleci pe spate ca să folosești greutatea corpului.',
      'Revii prea repede și pierzi tensiunea constantă pe care o dă cablul.',
    ],
    siguranta:
      'Nu încărca mult — umărul stă în poziție ridicată și se supraîncarcă ușor; oprește seria dacă simți disconfort în umăr.',
    alternative: ['Barbell_Curl', 'Concentration_Curls', 'Dumbbell_Alternate_Bicep_Curl'],
  },
  {
    id: 'Incline_Dumbbell_Curl',
    nume: 'Flexii cu gantere pe bancă înclinată',
    grupa: 'biceps',
    muschiPrimari: ['biceps'],
    muschiSecundari: [],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Incline_Dumbbell_Curl/0.jpg', 'Incline_Dumbbell_Curl/1.jpg'],
    pozitieInitiala:
      'Culcat pe spate pe o bancă înclinată, brațele atârnă întinse în jos pe lângă corp, palmele orientate înainte.',
    pozitieFinala:
      'Ganterele ridicate la nivelul umerilor, bicepșii contractați, brațele rămase în spatele liniei trunchiului.',
    pasi: [
      'Așază-te pe o bancă înclinată cu spatele sprijinit și brațele atârnând liber în jos.',
      'Rotește palmele înainte și ține coatele aproape de trunchi.',
      'Ridică ganterele contractând bicepșii, până ajung la nivelul umerilor.',
      'Ține o secundă în contracție, apoi coboară lent până brațele sunt complet întinse.',
    ],
    tehnica:
      'Înclinarea băncii pune bicepsul în întindere maximă de la început — acolo lucrează capul lung cel mai mult. Nu scurta amplitudinea de jos, acolo e tot câștigul.',
    respiratie: 'Expiră la ridicare, inspiră la coborâre.',
    greseli: [
      'Ridici umerii de pe bancă și duci coatele în față.',
      'Nu lași brațele să atârne complet întinse la începutul fiecărei repetări.',
      'Folosești o greutate prea mare, care face imposibilă coborârea controlată.',
    ],
    siguranta:
      'Pornește cu greutăți mici — poziția întinsă solicită puternic tendonul bicepsului la umăr.',
    alternative: ['Dumbbell_Alternate_Bicep_Curl', 'Spider_Curl', 'Concentration_Curls'],
  },
  {
    id: 'EZ-Bar_Curl',
    nume: 'Flexii pentru biceps cu bara EZ',
    grupa: 'biceps',
    muschiPrimari: ['biceps'],
    muschiSecundari: [],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['EZ-Bar_Curl/0.jpg', 'EZ-Bar_Curl/1.jpg'],
    pozitieInitiala:
      'În picioare, bara EZ ținută de mânerele exterioare cu palmele în sus și ușor înclinate spre interior, brațele întinse în jos.',
    pozitieFinala:
      'Bara ridicată la nivelul umerilor, bicepșii complet contractați, coatele lipite de trunchi.',
    pasi: [
      'Stai drept și prinde bara EZ de porțiunile late, exterioare, cu palmele în sus.',
      'Ține coatele lipite de trunchi și brațele de sus nemișcate.',
      'Ridică bara până la nivelul umerilor, concentrându-te pe mișcarea antebrațului.',
      'Strânge bicepșii sus pentru o clipă, apoi coboară lent bara la poziția inițială.',
    ],
    tehnica:
      'Forma ondulată a barei reduce tensiunea pe încheieturi față de bara dreaptă, deci e varianta mai bună dacă ai disconfort la pumni. Tempo lent la coborâre, fără smucituri.',
    respiratie: 'Expiră la ridicarea barei, inspiră la coborâre.',
    greseli: [
      'Te balansezi din șolduri ca să treci de punctul greu.',
      'Ridici coatele în față la final și scoți bicepsul din lucru.',
      'Nu întinzi complet brațele jos, lucrând doar jumătatea de sus.',
    ],
    siguranta:
      'Dacă apare durere în încheietură, mută priza spre interior; nu continua seria prin durere.',
    alternative: ['Barbell_Curl', 'Preacher_Curl', 'Dumbbell_Alternate_Bicep_Curl'],
  },
  {
    id: 'Spider_Curl',
    nume: 'Flexii tip păianjen pe banca înclinată',
    grupa: 'biceps',
    muschiPrimari: ['biceps'],
    muschiSecundari: [],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Spider_Curl/0.jpg', 'Spider_Curl/1.jpg'],
    pozitieInitiala:
      'Întins cu pieptul pe partea din față a băncii Scott, înclinat la circa 45 de grade, brațele atârnă vertical, bara ținută cu priză supinație la lățimea umerilor.',
    pozitieFinala:
      'Bara ridicată spre umeri, coatele fixe sub umeri, bicepșii complet contractați.',
    pasi: [
      'Așază bara pe partea de șezut a băncii Scott, astfel încât să stea echilibrată.',
      'Treci în fața băncii și sprijină-ți pieptul și abdomenul pe suprafața înclinată, la aproximativ 45 de grade.',
      'Fixează bine tălpile pe podea și sprijină brațele pe pernă, cu antebrațele atârnând liber.',
      'Prinde bara cu palmele în sus, la lățimea umerilor sau puțin mai îngust.',
      'Ridică bara contractând bicepșii și ține o secundă sus.',
      'Coboară lent bara până brațele sunt complet întinse.',
    ],
    tehnica:
      'Cu brațele atârnând vertical, tensiunea e maximă tocmai sus, în contracție — opusul flexiei la pupitru. Nu folosi niciun avânt; corpul sprijinit nu are de unde să ajute.',
    respiratie: 'Expiră la ridicarea barei, inspiră la coborâre.',
    greseli: [
      'Ridici pieptul de pe bancă și tragi cu spatele.',
      'Duci coatele spre spate ca să scurtezi cursa.',
      'Alegi o greutate prea mare, imposibil de controlat la coborâre.',
    ],
    siguranta:
      'Verifică echilibrul barei înainte de a te poziționa și coboară-o controlat la final, ca să nu-ți cadă pe picioare.',
    alternative: ['Preacher_Curl', 'Incline_Dumbbell_Curl', 'EZ-Bar_Curl'],
  },
  {
    id: 'Reverse_Barbell_Curl',
    nume: 'Flexii cu bara, priză pronație',
    grupa: 'biceps',
    muschiPrimari: ['biceps'],
    muschiSecundari: ['antebrate'],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Reverse_Barbell_Curl/0.jpg', 'Reverse_Barbell_Curl/1.jpg'],
    pozitieInitiala:
      'În picioare, trunchiul drept, bara ținută cu palmele în jos la lățimea umerilor, brațele întinse și coatele lângă trunchi.',
    pozitieFinala:
      'Bara ridicată la nivelul umerilor, încheieturile drepte în prelungirea antebrațului, mușchii brațului contractați.',
    pasi: [
      'Stai drept și prinde bara cu palmele orientate în jos, la lățimea umerilor.',
      'Ține coatele lipite de trunchi și brațele de sus nemișcate.',
      'Ridică bara până la nivelul umerilor, mișcând doar antebrațele.',
      'Ține o secundă în contracție, apoi coboară lent bara la poziția inițială.',
    ],
    tehnica:
      'Priza în pronație mută o mare parte din efort pe brahioradial și pe extensorii antebrațului, deci vei folosi o greutate vizibil mai mică decât la flexia clasică. Ține încheietura dreaptă, nu lăsată în jos.',
    respiratie: 'Expiră la ridicare, inspiră la coborâre.',
    greseli: [
      'Folosești aceeași greutate ca la flexia clasică și ajungi să te balansezi.',
      'Lași încheieturile să se îndoaie sub bară.',
      'Ridici coatele în față pentru a compensa oboseala.',
    ],
    siguranta:
      'Dacă simți tensiune în partea exterioară a cotului, redu greutatea — zona e predispusă la suprasolicitare.',
    alternative: ['Hammer_Curls', 'Barbell_Curl', 'Wrist_Roller'],
  },
  {
    id: 'Triceps_Pushdown',
    nume: 'Extensii la helcometru pentru triceps (pushdown)',
    grupa: 'triceps',
    muschiPrimari: ['triceps'],
    muschiSecundari: [],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Triceps_Pushdown/0.jpg', 'Triceps_Pushdown/1.jpg'],
    pozitieInitiala:
      'În picioare în fața helcometrului, ușor aplecat înainte, coatele lipite de trunchi, antebrațele ridicate spre scripete, bara prinsă cu palmele în jos.',
    pozitieFinala:
      'Bara împinsă până la coapse, brațele complet întinse, tricepșii contractați, coatele rămase lângă corp.',
    pasi: [
      'Prinde bara dreaptă sau cea angulată de la scripetele înalt, cu palmele în jos, la lățimea umerilor.',
      'Stai în picioare cu trunchiul drept, foarte ușor aplecat, și adu coatele lipite de corp.',
      'Împinge bara în jos folosind tricepșii, până atinge coapsele și brațele sunt complet întinse.',
      'Ține o secundă în contracție, apoi lasă bara să urce lent la poziția inițială.',
    ],
    tehnica:
      'Coatele sunt balamaua — dacă pleacă în față sau în lateral, mișcarea devine o împingere de piept. Oprește revenirea când antebrațul ajunge puțin peste paralel, ca să păstrezi tensiunea.',
    respiratie: 'Expiră când împingi bara în jos, inspiră la revenire.',
    greseli: [
      'Te apleci cu tot corpul peste bară ca să o împingi cu greutatea proprie.',
      'Depărtezi coatele de trunchi și implici umerii.',
      'Nu întinzi complet brațele jos și pierzi contracția.',
    ],
    siguranta:
      'Nu bloca violent coatele la final; întinde-le complet dar controlat.',
    alternative: [
      'Cable_Rope_Overhead_Triceps_Extension',
      'Tricep_Dumbbell_Kickback',
      'Bench_Dips',
    ],
  },
  {
    id: 'Lying_Triceps_Press',
    nume: 'Extensii culcat pentru triceps (zdrobitor de craniu)',
    grupa: 'triceps',
    muschiPrimari: ['triceps'],
    muschiSecundari: [],
    echipament: 'bara',
    nivel: 'intermediar',
    mecanica: 'izolare',
    poze: ['Lying_Triceps_Press/0.jpg', 'Lying_Triceps_Press/1.jpg'],
    pozitieInitiala:
      'Culcat pe o bancă plată, tălpile pe podea, bara ținută cu priză pronație medie și brațele întinse perpendicular pe trunchi.',
    pozitieFinala:
      'Bara coborâtă până aproape de frunte, coatele rămase în același loc, tricepșii în întindere.',
    pasi: [
      'Întinde-te pe o bancă plată, cu bara EZ sau dreaptă așezată pe podea în spatele capului.',
      'Prinde bara cu priză pronație la lățime medie și ridic-o deasupra ta, cu brațele perpendiculare pe trunchi.',
      'Coboară lent bara până atinge ușor fruntea, ținând brațele de sus complet nemișcate.',
      'Împinge bara înapoi sus folosind doar tricepșii.',
    ],
    tehnica:
      'Brațul de sus rămâne vertical pe toată durata mișcării — dacă îl lași să se încline spre piept, exercițiul devine o împingere. Coboară lent și oprește-te înainte de contactul brusc cu fruntea.',
    respiratie: 'Inspiră la coborârea barei, expiră când o împingi înapoi sus.',
    greseli: [
      'Depărtezi coatele în lateral pe măsură ce obosești.',
      'Cobori bara prea repede, aproape de față.',
      'Muți brațele spre piept și transformi mișcarea într-o presă îngustă.',
    ],
    siguranta:
      'Lucrează cu greutăți moderate și, dacă e posibil, cu un partener care să îți dea bara; exercițiul solicită mult articulația cotului.',
    alternative: [
      'Standing_Dumbbell_Triceps_Extension',
      'Cable_Rope_Overhead_Triceps_Extension',
      'Close-Grip_Barbell_Bench_Press',
    ],
  },
  {
    id: 'Dips_-_Triceps_Version',
    nume: 'Flotări la paralele pentru triceps',
    grupa: 'triceps',
    muschiPrimari: ['triceps'],
    muschiSecundari: ['piept', 'umeri'],
    echipament: 'corp',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Dips_-_Triceps_Version/0.jpg', 'Dips_-_Triceps_Version/1.jpg'],
    pozitieInitiala:
      'Susținut pe paralele cu brațele aproape întinse, trunchiul vertical, picioarele atârnă sub corp.',
    pozitieFinala:
      'Corpul coborât până formezi un unghi de 90 de grade între braț și antebraț, trunchiul tot vertical, coatele aproape de corp.',
    pasi: [
      'Urcă pe paralele și susține-ți greutatea cu brațele aproape întinse.',
      'Coboară lent, ținând trunchiul vertical și coatele aproape de corp.',
      'Oprește-te când brațul și antebrațul formează un unghi de 90 de grade.',
      'Împinge-te înapoi în sus folosind tricepșii, până revii la poziția inițială.',
    ],
    tehnica:
      'Trunchiul vertical și coatele strânse mută accentul pe triceps; dacă te apleci înainte, lucrul trece pe piept. Nu coborî mai jos de 90 de grade, acolo umărul e cel mai expus.',
    respiratie: 'Inspiră la coborâre, expiră când te împingi în sus.',
    greseli: [
      'Te apleci mult înainte și exercițiul devine unul de piept.',
      'Cobori prea adânc și lași umerii să urce spre urechi.',
      'Folosești legănarea picioarelor ca să îți dai avânt.',
    ],
    siguranta:
      'Dacă nu poți controla coborârea, folosește aparatul cu asistență sau o bandă elastică în loc să forțezi amplitudinea.',
    alternative: ['Bench_Dips', 'Close-Grip_Barbell_Bench_Press', 'Triceps_Pushdown'],
  },
  {
    id: 'Standing_Dumbbell_Triceps_Extension',
    nume: 'Extensii pentru triceps cu gantera deasupra capului',
    grupa: 'triceps',
    muschiPrimari: ['triceps'],
    muschiSecundari: [],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: [
      'Standing_Dumbbell_Triceps_Extension/0.jpg',
      'Standing_Dumbbell_Triceps_Extension/1.jpg',
    ],
    pozitieInitiala:
      'În picioare, tălpile la lățimea umerilor, gantera ținută cu ambele mâini deasupra capului, brațele complet întinse și palmele spre tavan.',
    pozitieFinala:
      'Gantera coborâtă în spatele capului până antebrațele ating bicepșii, coatele rămase apropiate și orientate în sus.',
    pasi: [
      'Stai în picioare cu tălpile la lățimea umerilor și prinde gantera cu ambele palme, cuprinzând discul de sus.',
      'Ridică gantera deasupra capului până brațele sunt complet întinse.',
      'Coboară gantera în spatele capului într-un arc, până antebrațele ating bicepșii, ținând coatele apropiate.',
      'Împinge gantera înapoi sus folosind tricepșii.',
    ],
    tehnica:
      'Coatele rămân apropiate și îndreptate spre tavan — tendința naturală e să se depărteze, ceea ce scoate tricepsul din lucru. Poziția deasupra capului întinde capul lung al tricepsului, deci amplitudinea completă contează mult aici.',
    respiratie: 'Inspiră la coborârea ganterei, expiră la ridicare.',
    greseli: [
      'Depărtezi coatele în lateral ca să poți ridica mai mult.',
      'Te arcuiești pe spate din lombari în loc să strângi abdomenul.',
      'Cobori gantera doar pe jumătate și pierzi întinderea.',
    ],
    siguranta:
      'Ține abdomenul contractat ca să protejezi zona lombară și folosește o greutate pe care o poți controla cu o singură mână, pentru siguranță în spatele capului.',
    alternative: [
      'Cable_Rope_Overhead_Triceps_Extension',
      'Lying_Triceps_Press',
      'Triceps_Overhead_Extension_with_Rope',
    ],
  },
  {
    id: 'Close-Grip_Barbell_Bench_Press',
    nume: 'Împins la piept cu priză îngustă',
    grupa: 'triceps',
    muschiPrimari: ['triceps'],
    muschiSecundari: ['piept', 'umeri'],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: [
      'Close-Grip_Barbell_Bench_Press/0.jpg',
      'Close-Grip_Barbell_Bench_Press/1.jpg',
    ],
    pozitieInitiala:
      'Culcat pe banca plată, bara ridicată deasupra pieptului cu brațele întinse și priză la lățimea umerilor.',
    pozitieFinala:
      'Bara coborâtă pe mijlocul pieptului, coatele strânse lângă trunchi, antebrațele verticale.',
    pasi: [
      'Întinde-te pe o bancă plată și prinde bara cu o priză îngustă, aproximativ la lățimea umerilor.',
      'Ridică bara din suport și ține-o deasupra ta cu brațele întinse.',
      'Coboară lent bara până atinge mijlocul pieptului, ținând coatele aproape de trunchi.',
      'După o scurtă pauză, împinge bara înapoi sus folosind tricepșii și blochează brațele o secundă.',
      'La final, așază bara înapoi în suport.',
    ],
    tehnica:
      'Diferența față de împinsul clasic e traseul coatelor: aici rămân lipite de corp, nu deschise în lateral. Coborârea trebuie să dureze de două ori mai mult decât împingerea.',
    respiratie: 'Inspiră la coborârea barei, expiră la împingere.',
    greseli: [
      'Prinzi bara prea îngust și încheieturile se îndoaie dureros.',
      'Deschizi coatele în lateral și efortul trece pe piept.',
      'Ridici fundul de pe bancă pentru a împinge mai mult.',
    ],
    siguranta:
      'Lucrează cu un partener sau în rack cu limitatoare; priza îngustă e mai instabilă decât cea standard.',
    alternative: ['Dips_-_Triceps_Version', 'Lying_Triceps_Press', 'Triceps_Pushdown'],
  },
  {
    id: 'Bench_Dips',
    nume: 'Flotări inverse la bancă',
    grupa: 'triceps',
    muschiPrimari: ['triceps'],
    muschiSecundari: ['piept', 'umeri'],
    echipament: 'corp',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Bench_Dips/0.jpg', 'Bench_Dips/1.jpg'],
    pozitieInitiala:
      'Cu spatele la bancă, palmele sprijinite pe marginea ei la lățimea umerilor, brațele întinse, picioarele întinse înainte pe podea.',
    pozitieFinala:
      'Corpul coborât prin îndoirea coatelor până la puțin sub 90 de grade, antebrațele verticale, coatele apropiate.',
    pasi: [
      'Pune o bancă în spatele tău și sprijină palmele pe marginea ei, la lățimea umerilor, cu brațele întinse.',
      'Întinde picioarele înainte, cu corpul îndoit din șolduri și trunchiul perpendicular pe picioare.',
      'Coboară corpul îndoind coatele, până unghiul dintre braț și antebraț e puțin sub 90 de grade.',
      'Împinge-te înapoi în sus folosind tricepșii, până brațele sunt din nou întinse.',
    ],
    tehnica:
      'Coatele merg drept în spate, nu în lateral, iar antebrațele rămân verticale. Ține șezutul aproape de bancă — cu cât te depărtezi, cu atât umărul e mai solicitat.',
    respiratie: 'Inspiră la coborâre, expiră când te împingi în sus.',
    greseli: [
      'Cobori prea adânc și umerii se rotesc înainte.',
      'Depărtezi coatele în lateral.',
      'Te îndepărtezi de bancă și pui tensiune mare pe articulația umărului.',
    ],
    siguranta:
      'Dacă simți apăsare în fața umărului, redu amplitudinea sau treci la flotări la paralele cu asistență.',
    alternative: ['Dips_-_Triceps_Version', 'Triceps_Pushdown', 'Body-Up'],
  },
  {
    id: 'Cable_Rope_Overhead_Triceps_Extension',
    nume: 'Extensii cu funia la helcometru, deasupra capului',
    grupa: 'triceps',
    muschiPrimari: ['triceps'],
    muschiSecundari: [],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: [
      'Cable_Rope_Overhead_Triceps_Extension/0.jpg',
      'Cable_Rope_Overhead_Triceps_Extension/1.jpg',
    ],
    pozitieInitiala:
      'În picioare cu spatele la scripetele de jos, funia prinsă cu ambele mâini și brațele întinse deasupra capului, palmele față în față.',
    pozitieFinala:
      'Funia coborâtă în spatele capului, coatele apropiate și orientate în sus, tricepșii complet întinși.',
    pasi: [
      'Prinde funia atașată la scripetele de jos al helcometrului.',
      'Ridică mâinile deasupra capului cu priză neutră, brațele întinse și coatele aproape de cap.',
      'Coboară lent funia în spatele capului, ținând brațele de sus nemișcate, până simți tricepșii întinși.',
      'Revino la poziția inițială întinzând coatele și contractând tricepșii.',
    ],
    tehnica:
      'Cablul menține tensiune constantă inclusiv în poziția întinsă, lucru pe care gantera nu îl face. Depărtează capetele funiei la final pentru o contracție mai bună.',
    respiratie: 'Inspiră la coborârea funiei, expiră la întinderea brațelor.',
    greseli: [
      'Lași coatele să se deschidă larg în lateral.',
      'Te arcuiești pe spate din lombari în loc să stai cu abdomenul strâns.',
      'Cobori prea puțin și nu ajungi niciodată în întindere.',
    ],
    siguranta:
      'Fixează un picior mai în față pentru stabilitate și ține coloana neutră, fără hiperextensie lombară.',
    alternative: [
      'Triceps_Overhead_Extension_with_Rope',
      'Standing_Dumbbell_Triceps_Extension',
      'Triceps_Pushdown',
    ],
  },
  {
    id: 'Triceps_Overhead_Extension_with_Rope',
    nume: 'Extensii pentru triceps cu funia, din spatele capului',
    grupa: 'triceps',
    muschiPrimari: ['triceps'],
    muschiSecundari: [],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: [
      'Triceps_Overhead_Extension_with_Rope/0.jpg',
      'Triceps_Overhead_Extension_with_Rope/1.jpg',
    ],
    pozitieInitiala:
      'În picioare cu spatele la scripete, picioarele decalate, mâinile cu funia în spatele capului și coatele îndoite, orientate în sus.',
    pozitieFinala:
      'Brațele întinse complet deasupra capului, coatele blocate controlat, tricepșii contractați.',
    pasi: [
      'Atașează funia la scripetele de jos, prinde-o cu ambele mâini și întoarce-te cu spatele la aparat.',
      'Adu mâinile în spatele capului, cu coatele îndoite și îndreptate în sus.',
      'Decalează picioarele și înclină-te ușor înainte pentru stabilitate.',
      'Întinde coatele și ridică mâinile deasupra capului, păstrând brațele de sus pe loc.',
      'Strânge tricepșii sus, apoi coboară lent greutatea la poziția inițială.',
    ],
    tehnica:
      'Numai cotul se mișcă — brațul de sus rămâne orientat înainte și în sus pe tot parcursul. Opriți mișcarea exact când brațele sunt întinse, fără smucitură finală.',
    respiratie: 'Expiră la întinderea brațelor, inspiră la revenirea în spatele capului.',
    greseli: [
      'Împingi din picioare și din trunchi în loc să folosești tricepșii.',
      'Lași coatele să coboare spre umeri pe măsură ce obosești.',
      'Folosești o greutate care te trage în spate și îți pierzi echilibrul.',
    ],
    siguranta:
      'Verifică echilibrul înainte de prima repetare; dacă greutatea te trage spre aparat, redu-o.',
    alternative: [
      'Cable_Rope_Overhead_Triceps_Extension',
      'Standing_Dumbbell_Triceps_Extension',
      'Lying_Triceps_Press',
    ],
  },
  {
    id: 'Tricep_Dumbbell_Kickback',
    nume: 'Extensii pentru triceps cu gantere, aplecat (kickback)',
    grupa: 'triceps',
    muschiPrimari: ['triceps'],
    muschiSecundari: [],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Tricep_Dumbbell_Kickback/0.jpg', 'Tricep_Dumbbell_Kickback/1.jpg'],
    pozitieInitiala:
      'Aplecat din șolduri cu trunchiul aproape paralel cu podeaua, genunchii ușor îndoiți, brațele de sus lipite de trunchi și antebrațele atârnând vertical, cu coatele la 90 de grade.',
    pozitieFinala:
      'Brațele complet întinse în spate, ganterele la nivelul șoldurilor, tricepșii contractați.',
    pasi: [
      'Ia câte o ganteră în fiecare mână, cu palmele spre trunchi, și apleacă-te din șolduri cu genunchii ușor îndoiți.',
      'Ține spatele drept, capul sus și adu brațele de sus lipite de trunchi, paralele cu podeaua.',
      'Întinde coatele și du ganterele în spate până brațele sunt complet întinse.',
      'Fă o scurtă pauză în contracție, apoi coboară lent ganterele la 90 de grade.',
    ],
    tehnica:
      'Întregul exercițiu depinde de poziția brațului de sus: trebuie să rămână paralel cu podeaua. Contracția maximă e la final, deci ține o clipă acolo în loc să grăbești repetările.',
    respiratie: 'Expiră la întinderea brațului, inspiră la revenire.',
    greseli: [
      'Ridici trunchiul pe măsură ce obosești și pierzi unghiul.',
      'Legeni gantera în spate în loc să o împingi cu tricepsul.',
      'Lași brațul de sus să coboare sub paralel.',
    ],
    siguranta:
      'Ține spatele neutru, nu cocoșat; dacă nu poți menține poziția aplecată, sprijină o mână pe bancă.',
    alternative: ['Triceps_Pushdown', 'Bench_Dips', 'Standing_Dumbbell_Triceps_Extension'],
  },
  {
    id: 'Body-Up',
    nume: 'Ridicări din planșă pe antebrațe (body-up)',
    grupa: 'triceps',
    muschiPrimari: ['triceps'],
    muschiSecundari: ['abdomen', 'antebrate'],
    echipament: 'corp',
    nivel: 'intermediar',
    mecanica: 'izolare',
    poze: ['Body-Up/0.jpg', 'Body-Up/1.jpg'],
    pozitieInitiala:
      'În planșă pe antebrațe, sprijinit pe vârfuri, trunchiul drept, antebrațele la lățimea umerilor pe podea.',
    pozitieFinala:
      'Corpul ridicat pe palme cu brațele întinse, trunchiul la fel de drept, coatele desprinse de podea.',
    pasi: [
      'Așază-te în planșă pe antebrațe, sprijinit pe vârfuri, cu trunchiul drept ca o scândură.',
      'Apasă ferm palmele în podea și întinde coatele pentru a ridica corpul de pe antebrațe.',
      'Menține trunchiul rigid, fără să lași șoldurile să urce sau să cadă.',
      'Coboară lent înapoi pe antebrațe, îndoind coatele controlat.',
    ],
    tehnica:
      'Corpul se mișcă într-o singură bucată — dacă ridici întâi șoldurile, tricepsul nu mai lucrează. Mergi încet la coborâre, acolo e partea grea.',
    respiratie: 'Expiră când împingi în sus, inspiră la coborârea pe antebrațe.',
    greseli: [
      'Ridici șoldurile primele și corpul se îndoaie din mijloc.',
      'Lași lombarii să se lase în jos.',
      'Te sprijini pe o singură parte și te răsucești.',
    ],
    siguranta:
      'Fă exercițiul pe o saltea, ca să nu îți lovești coatele; dacă nu poți menține trunchiul drept, oprește seria.',
    alternative: ['Bench_Dips', 'Triceps_Pushdown', 'Plank'],
  },
  {
    id: 'Wrist_Roller',
    nume: 'Rulare cu rola pentru antebrațe',
    grupa: 'antebrate',
    muschiPrimari: ['antebrate'],
    muschiSecundari: ['umeri'],
    echipament: 'altele',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Wrist_Roller/0.jpg', 'Wrist_Roller/1.jpg'],
    pozitieInitiala:
      'În picioare cu tălpile la lățimea umerilor, rola ținută cu ambele mâini în priză pronație, brațele întinse înainte și paralele cu podeaua, greutatea atârnând jos.',
    pozitieFinala:
      'Greutatea ridicată până aproape de rolă prin înfășurarea completă a corzii, brațele tot întinse înainte.',
    pasi: [
      'Stai drept, cu tălpile la lățimea umerilor, și prinde rola cu ambele mâini, palmele în jos.',
      'Ridică brațele întinse în față până sunt paralele cu podeaua; verifică să nu fie coarda deja înfășurată.',
      'Rotește alternativ încheieturile în sus, înfășurând coarda și ridicând greutatea.',
      'Când greutatea ajunge sus, desfășoară coarda rotind încheieturile în sens invers, până greutatea revine jos.',
    ],
    tehnica:
      'Tot corpul rămâne nemișcat în afară de încheieturi; dacă începi să cobori brațele, umerii preiau efortul. Coborârea controlată a greutății lucrează antebrațul cel puțin la fel de mult ca urcarea.',
    respiratie: 'Respiră constant și ritmic, fără să îți ții respirația pe durata rulării.',
    greseli: [
      'Cobori brațele pentru a te odihni, în loc să oprești seria.',
      'Lași greutatea să se desfășoare singură, necontrolat.',
      'Rotești din tot brațul, nu din încheietură.',
    ],
    siguranta:
      'Pornește cu o greutate mică — umerii obosesc înaintea antebrațelor și ridicarea devine nesigură.',
    alternative: [
      'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench',
      'Cable_Wrist_Curl',
      'Farmers_Walk',
    ],
  },
  {
    id: 'Palms-Down_Wrist_Curl_Over_A_Bench',
    nume: 'Flexii de încheieturi cu bara, palmele în jos, pe bancă',
    grupa: 'antebrate',
    muschiPrimari: ['antebrate'],
    muschiSecundari: [],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: [
      'Palms-Down_Wrist_Curl_Over_A_Bench/0.jpg',
      'Palms-Down_Wrist_Curl_Over_A_Bench/1.jpg',
    ],
    pozitieInitiala:
      'În genunchi în fața băncii, antebrațele sprijinite pe ea, încheieturile depășind marginea, bara ținută cu palmele în jos și pumnii lăsați în jos.',
    pozitieFinala:
      'Încheieturile ridicate cât mai sus cu bara, extensorii antebrațului contractați, antebrațele rămase lipite de bancă.',
    pasi: [
      'Așază o bară pe o parte a unei bănci plate.',
      'Îngenunchează cu fața la bancă și prinde bara cu palmele în jos.',
      'Sprijină antebrațele pe bancă, astfel încât încheieturile să depășească marginea.',
      'Ridică bara doar din încheieturi, cât de sus poți, și ține scurt contracția.',
      'Coboară lent încheieturile până pumnii atârnă complet, fără să miști antebrațele.',
    ],
    tehnica:
      'Antebrațele rămân lipite de bancă — singura articulație care lucrează este încheietura. Greutatea trebuie să fie mică: amplitudinea e scurtă și mușchiul mic.',
    respiratie: 'Expiră la ridicarea barei, inspiră la coborâre.',
    greseli: [
      'Ridici coatele de pe bancă și tragi cu bicepșii.',
      'Folosești o greutate prea mare și faci mișcări minuscule.',
      'Nu lași pumnii să coboare complet, pierzând întinderea.',
    ],
    siguranta:
      'Oprește-te la primul semn de durere ascuțită în încheietură — extensorii se inflamează ușor.',
    alternative: [
      'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench',
      'Reverse_Barbell_Curl',
      'Wrist_Roller',
    ],
  },
  {
    id: 'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench',
    nume: 'Flexii de încheieturi cu bara, palmele în sus, pe bancă',
    grupa: 'antebrate',
    muschiPrimari: ['antebrate'],
    muschiSecundari: [],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: [
      'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench/0.jpg',
      'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench/1.jpg',
    ],
    pozitieInitiala:
      'În genunchi în fața băncii, antebrațele sprijinite pe ea cu palmele în sus, încheieturile depășind marginea și bara coborâtă.',
    pozitieFinala:
      'Bara ridicată prin flexia încheieturilor, pumnii strânși sus, antebrațele nemișcate pe bancă.',
    pasi: [
      'Pune o bară pe o parte a unei bănci plate.',
      'Îngenunchează cu fața la bancă și prinde bara cu palmele în sus.',
      'Sprijină antebrațele pe bancă, cu încheieturile dincolo de margine.',
      'Flexează încheieturile și ridică bara cât de sus poți, ținând scurt contracția.',
      'Coboară lent bara, lăsând-o chiar să se rostogolească spre degete pentru o întindere completă.',
    ],
    tehnica:
      'Varianta cu palmele în sus lucrează flexorii antebrațului, cei care dau forța prizei. Lasă bara să coboare până în vârful degetelor și strânge-o înapoi — asta crește amplitudinea utilă.',
    respiratie: 'Expiră la ridicarea barei, inspiră la coborâre.',
    greseli: [
      'Ridici antebrațele de pe bancă pentru a ajuta mișcarea.',
      'Scurtezi amplitudinea și faci doar oscilații mici.',
      'Alegi o greutate prea mare, care îți forțează încheietura la coborâre.',
    ],
    siguranta:
      'Ține bara ferm când o lași spre degete, ca să nu îți scape; nu lucra prin durere articulară.',
    alternative: [
      'Palms-Down_Wrist_Curl_Over_A_Bench',
      'Cable_Wrist_Curl',
      'Finger_Curls',
    ],
  },
  {
    id: 'Farmers_Walk',
    nume: 'Mersul fermierului',
    grupa: 'antebrate',
    muschiPrimari: ['antebrate'],
    muschiSecundari: [
      'abdomen',
      'fesieri',
      'femurali',
      'lombari',
      'cvadricepsi',
      'trapez',
    ],
    echipament: 'altele',
    nivel: 'intermediar',
    mecanica: 'compus',
    poze: ['Farmers_Walk/0.jpg', 'Farmers_Walk/1.jpg'],
    pozitieInitiala:
      'În picioare între cele două greutăți, aplecat din șolduri cu spatele drept, mâinile pe mânere.',
    pozitieFinala:
      'În picioare, complet ridicat, greutățile atârnând pe lângă corp, umerii trași în spate și privirea înainte.',
    pasi: [
      'Așază-te între cele două greutăți — mânere speciale, gantere grele sau bare scurte.',
      'Prinde mânerele și ridică greutățile împingând în călcâie, cu spatele drept și privirea înainte.',
      'Mergi cu pași scurți și rapizi pe distanța stabilită, de obicei 15-30 de metri.',
      'Așază greutățile jos controlat, îndoind genunchii și șoldurile.',
    ],
    tehnica:
      'Cheia e trunchiul: umerii trași în spate, abdomenul strâns, coloana neutră. Pașii scurți și deși mențin echilibrul mai bine decât pașii mari.',
    respiratie: 'Respiră continuu, ritmat cu pașii; nu îți ține respirația pe toată distanța.',
    greseli: [
      'Te cocoșezi și lași umerii să cadă înainte.',
      'Faci pași mari și începi să te clatini.',
      'Arunci greutățile pe jos la final în loc să le cobori.',
    ],
    siguranta:
      'Verifică traseul să fie liber și încălțămintea stabilă; coboară greutățile din genunchi, nu din spate.',
    alternative: ['Plate_Pinch', 'Wrist_Roller', 'Barbell_Shrug'],
  },
  {
    id: 'Cable_Wrist_Curl',
    nume: 'Flexii de încheieturi la helcometru',
    grupa: 'antebrate',
    muschiPrimari: ['antebrate'],
    muschiSecundari: [],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Cable_Wrist_Curl/0.jpg', 'Cable_Wrist_Curl/1.jpg'],
    pozitieInitiala:
      'Așezat pe bancă în fața scripetelui de jos, antebrațele sprijinite pe coapse, bara ținută cu palmele în sus și încheieturile depășind genunchii.',
    pozitieFinala:
      'Bara ridicată prin flexia încheieturilor, antebrațele rămase pe coapse, flexorii contractați.',
    pasi: [
      'Pune o bancă plată în fața unui scripete de jos cu bară dreaptă atașată.',
      'Prinde bara cu palmele în sus, la o priză între îngustă și lățimea umerilor.',
      'Sprijină antebrațele pe coapse, cu încheieturile trecând puțin dincolo de genunchi.',
      'Ridică bara doar din încheieturi și menține contracția o secundă.',
      'Coboară lent încheieturile la poziția inițială, fără să miști antebrațele.',
    ],
    tehnica:
      'Cablul păstrează tensiune și în poziția de jos, spre deosebire de bară, deci antebrațul lucrează pe toată cursa. Mișcă exclusiv încheietura.',
    respiratie: 'Expiră la ridicarea barei, inspiră la coborâre.',
    greseli: [
      'Ridici antebrațele de pe coapse.',
      'Tragi din umeri pentru a ajuta mișcarea.',
      'Folosești o greutate care te obligă să scurtezi amplitudinea.',
    ],
    siguranta:
      'Reglează greutatea astfel încât să poți opri bara în orice punct; nu continua dacă apare durere în încheietură.',
    alternative: [
      'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench',
      'Wrist_Roller',
      'Finger_Curls',
    ],
  },
  {
    id: 'Plate_Pinch',
    nume: 'Strângere de discuri între degete',
    grupa: 'antebrate',
    muschiPrimari: ['antebrate'],
    muschiSecundari: [],
    echipament: 'altele',
    nivel: 'intermediar',
    mecanica: 'izolare',
    poze: ['Plate_Pinch/0.jpg', 'Plate_Pinch/1.jpg'],
    pozitieInitiala:
      'În picioare, două discuri lipite cu fețele netede în afară, ținute între degete și police, brațul întins pe lângă corp.',
    pozitieFinala:
      'Discurile menținute strâns în aceeași poziție, degetele contractate, brațul tot întins pe lângă corp.',
    pasi: [
      'Ia două discuri cu margine lată și lipește-le cu fețele netede spre exterior.',
      'Prinde-le cu degetele pe o parte și cu policele pe cealaltă, ținându-le împreună.',
      'Strânge cât poți de tare și menține poziția cât reziști.',
      'Așază discurile jos, apoi repetă cu cealaltă mână.',
    ],
    tehnica:
      'Exercițiul se măsoară în secunde, nu în repetări. Ține umărul relaxat și brațul întins; forța vine doar din degete și police.',
    respiratie: 'Respiră normal pe durata menținerii, fără apnee.',
    greseli: [
      'Sprijini discurile de coapsă ca să nu cadă.',
      'Începi cu discuri prea grele și le scapi imediat.',
      'Îți ții respirația pe toată durata menținerii.',
    ],
    siguranta:
      'Ține picioarele în lateral față de traseul de cădere al discurilor și lucrează pe o suprafață care nu se deteriorează.',
    alternative: ['Farmers_Walk', 'Finger_Curls', 'Wrist_Roller'],
  },
  {
    id: 'Finger_Curls',
    nume: 'Flexii din degete cu bara',
    grupa: 'antebrate',
    muschiPrimari: ['antebrate'],
    muschiSecundari: [],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Finger_Curls/0.jpg', 'Finger_Curls/1.jpg'],
    pozitieInitiala:
      'În picioare, tălpile puțin mai depărtate decât umerii, bara ținută cu palmele în sus la lățimea umerilor, brațele întinse în jos.',
    pozitieFinala:
      'Bara strânsă complet în palmă prin închiderea degetelor, antebrațele contractate, brațele tot întinse.',
    pasi: [
      'Prinde bara cu ambele mâini, palmele în sus, la lățimea umerilor.',
      'Stai în picioare cu tălpile puțin mai depărtate decât umerii și brațele întinse în jos.',
      'Deschide degetele și lasă bara să se rostogolească până la ultima falangă.',
      'Închide degetele și strânge bara cât de sus poți, menținând contracția o clipă.',
    ],
    tehnica:
      'Mișcarea vine exclusiv din degete; încheietura și cotul rămân nemișcate. Amplitudinea e mică, deci contează mult pauza în contracție.',
    respiratie: 'Expiră când strângi bara, inspiră când deschizi degetele.',
    greseli: [
      'Flexezi încheietura în loc să folosești doar degetele.',
      'Deschizi degetele prea mult și riști să scapi bara.',
      'Folosești greutăți mari și faci mișcarea prea scurtă.',
    ],
    siguranta:
      'Lucrează cu greutate moderată și deasupra unei zone libere; bara se poate rostogoli din mână la oboseală.',
    alternative: ['Plate_Pinch', 'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench', 'Farmers_Walk'],
  },
  {
    id: 'Standing_Palms-Up_Barbell_Behind_The_Back_Wrist_Curl',
    nume: 'Flexii de încheieturi cu bara la spate, în picioare',
    grupa: 'antebrate',
    muschiPrimari: ['antebrate'],
    muschiSecundari: [],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: [
      'Standing_Palms-Up_Barbell_Behind_The_Back_Wrist_Curl/0.jpg',
      'Standing_Palms-Up_Barbell_Behind_The_Back_Wrist_Curl/1.jpg',
    ],
    pozitieInitiala:
      'În picioare, bara ținută la spate cu brațele întinse și priză la lățimea umerilor, pumnii lăsați relaxat în jos.',
    pozitieFinala:
      'Bara ridicată prin flexia încheieturilor spre fese, antebrațele contractate, brațele rămase întinse.',
    pasi: [
      'Stai drept și ține bara la spate, în dreptul feselor, cu brațele întinse și mâinile la lățimea umerilor.',
      'Privește înainte, cu tălpile la lățimea umerilor.',
      'Ridică bara într-un arc scurt, flexând doar încheieturile, și menține contracția o secundă.',
      'Coboară lent bara la poziția inițială.',
      'La final, pune bara în rack sau coboar-o pe podea îndoind genunchii.',
    ],
    tehnica:
      'Numai încheieturile se mișcă — brațele rămân întinse și lipite de corp. Cel mai simplu e să iei bara dintr-un rack la nivelul șoldurilor sau de la un partener.',
    respiratie: 'Expiră la ridicarea barei, inspiră la coborâre.',
    greseli: [
      'Flexezi coatele și transformi mișcarea într-o tracțiune.',
      'Te apleci înainte pentru a ridica mai ușor.',
      'Folosești o greutate care nu îți permite control la coborâre.',
    ],
    siguranta:
      'Ridică și coboară bara cu genunchii îndoiți și spatele drept; nu o lăsa să cadă în spatele tău.',
    alternative: [
      'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench',
      'Cable_Wrist_Curl',
      'Wrist_Roller',
    ],
  },
  {
    id: 'Dumbbell_Shrug',
    nume: 'Ridicări de umeri cu gantere',
    grupa: 'trapez',
    muschiPrimari: ['trapez'],
    muschiSecundari: [],
    echipament: 'gantere',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Dumbbell_Shrug/0.jpg', 'Dumbbell_Shrug/1.jpg'],
    pozitieInitiala:
      'În picioare, trunchiul drept, câte o ganteră în fiecare mână cu brațele întinse pe lângă corp și palmele spre coapse.',
    pozitieFinala:
      'Umerii ridicați cât mai sus spre urechi, brațele tot întinse, trapezul contractat.',
    pasi: [
      'Stai drept, cu câte o ganteră în fiecare mână și brațele întinse pe lângă corp.',
      'Ridică umerii cât de sus poți, fără să îndoi coatele.',
      'Ține contracția o secundă în punctul de sus.',
      'Coboară umerii lent la poziția inițială.',
    ],
    tehnica:
      'Umerii urcă vertical, nu în cerc — rotirea umerilor nu adaugă nimic și solicită inutil articulația. Brațele rămân întinse; dacă îndoi coatele, lucrezi cu bicepșii.',
    respiratie: 'Expiră la ridicarea umerilor, inspiră la coborâre.',
    greseli: [
      'Rotești umerii în cerc în loc să îi ridici drept în sus.',
      'Îndoi coatele și tragi ganterele cu bicepșii.',
      'Împingi capul în față la fiecare repetare.',
    ],
    siguranta:
      'Nu roti umerii sub sarcină și ține gâtul relaxat, fără să împingi bărbia înainte.',
    alternative: ['Barbell_Shrug', 'Cable_Shrugs', 'Leverage_Shrug'],
  },
  {
    id: 'Barbell_Shrug',
    nume: 'Ridicări de umeri cu bara',
    grupa: 'trapez',
    muschiPrimari: ['trapez'],
    muschiSecundari: [],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Barbell_Shrug/0.jpg', 'Barbell_Shrug/1.jpg'],
    pozitieInitiala:
      'În picioare, tălpile la lățimea umerilor, bara ținută în față cu palmele spre coapse și brațele complet întinse.',
    pozitieFinala:
      'Umerii ridicați cât mai sus, bara urcată vertical câțiva centimetri, brațele rămase întinse.',
    pasi: [
      'Stai drept, cu tălpile la lățimea umerilor, și ține bara în fața coapselor cu palmele în jos, puțin mai larg decât umerii.',
      'Ridică umerii cât de sus poți, fără să îndoi coatele, și expiră.',
      'Menține contracția o secundă în punctul de sus.',
      'Coboară lent umerii la poziția inițială, inspirând.',
    ],
    tehnica:
      'Trapezul ridică, brațele doar țin bara. Dacă greutatea e prea mare pentru priză, folosește chingi — astfel antrenezi trapezul, nu limitarea prizei.',
    respiratie: 'Expiră la ridicarea umerilor, inspiră la coborâre.',
    greseli: [
      'Îndoi coatele și tragi bara ca la ramat.',
      'Te apleci pe spate ca să dai impuls.',
      'Faci repetările rapid, fără pauză sus și fără control la coborâre.',
    ],
    siguranta:
      'Ține coloana neutră și nu roti umerii; ia bara de pe rack sau de pe podea cu genunchii îndoiți.',
    alternative: ['Dumbbell_Shrug', 'Clean_Shrug', 'Cable_Shrugs'],
  },
  {
    id: 'Cable_Shrugs',
    nume: 'Ridicări de umeri la helcometru',
    grupa: 'trapez',
    muschiPrimari: ['trapez'],
    muschiSecundari: [],
    echipament: 'cablu',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Cable_Shrugs/0.jpg', 'Cable_Shrugs/1.jpg'],
    pozitieInitiala:
      'În picioare aproape de scripetele de jos, bara ținută cu palmele în jos la lățimea umerilor, brațele întinse în față.',
    pozitieFinala:
      'Umerii ridicați cât mai sus spre urechi, brațele tot întinse, cablul în tensiune.',
    pasi: [
      'Prinde bara atașată la scripetele de jos, cu palmele în jos, la lățimea umerilor sau puțin mai larg.',
      'Stai drept, aproape de aparat, cu brațele întinse în fața ta.',
      'Ridică umerii cât de sus poți și ține contracția o secundă.',
      'Coboară lent umerii la poziția inițială.',
    ],
    tehnica:
      'Cablul trage ușor înainte, deci trebuie să stai aproape de aparat ca să păstrezi traseul vertical al umerilor. Brațele rămân întinse tot timpul.',
    respiratie: 'Expiră la ridicarea umerilor, inspiră la coborâre.',
    greseli: [
      'Stai prea departe de scripete și te tragi înainte.',
      'Îndoi coatele și implici bicepșii.',
      'Cobori greutatea brusc, fără fază excentrică.',
    ],
    siguranta:
      'Nu lăsa placa de greutăți să cadă liber la final și păstrează gâtul relaxat pe toată seria.',
    alternative: ['Dumbbell_Shrug', 'Barbell_Shrug', 'Leverage_Shrug'],
  },
  {
    id: 'Upright_Cable_Row',
    nume: 'Ramat vertical la helcometru',
    grupa: 'trapez',
    muschiPrimari: ['trapez'],
    muschiSecundari: ['umeri'],
    echipament: 'cablu',
    nivel: 'intermediar',
    mecanica: 'compus',
    poze: ['Upright_Cable_Row/0.jpg', 'Upright_Cable_Row/1.jpg'],
    pozitieInitiala:
      'În picioare cu spatele drept, bara de la scripetele de jos ținută în dreptul coapselor, priză pronație puțin mai îngustă decât umerii, brațele aproape întinse.',
    pozitieFinala:
      'Bara trasă aproape de bărbie, coatele ridicate deasupra antebrațelor și în lateral, trunchiul nemișcat.',
    pasi: [
      'Prinde bara de la scripetele de jos cu palmele spre coapse, la o priză puțin mai îngustă decât umerii.',
      'Stai drept, cu bara pe coapse, brațele aproape întinse și spatele neutru.',
      'Trage bara în sus pe lângă corp, ridicând coatele în lateral, până aproape de bărbie.',
      'Fă o pauză scurtă sus, apoi coboară lent bara la poziția inițială.',
    ],
    tehnica:
      'Coatele conduc mișcarea și trebuie să fie mereu mai sus decât antebrațele. Dacă simți apăsare în umăr, oprește-te la nivelul pieptului în loc să urci până la bărbie.',
    respiratie: 'Expiră când tragi bara în sus, inspiră la coborâre.',
    greseli: [
      'Tragi cu bicepșii, cu coatele rămase sub mâini.',
      'Legeni trunchiul înainte și înapoi.',
      'Prinzi bara prea îngust, ceea ce răsucește umărul spre interior.',
    ],
    siguranta:
      'Dacă apare durere sau clinchet în umăr, redu amplitudinea sau înlocuiește exercițiul cu ridicări de umeri.',
    alternative: ['Upright_Barbell_Row', 'Standing_Dumbbell_Upright_Row', 'Barbell_Shrug'],
  },
  {
    id: 'Leverage_Shrug',
    nume: 'Ridicări de umeri la aparat cu mânere',
    grupa: 'trapez',
    muschiPrimari: ['trapez'],
    muschiSecundari: ['antebrate'],
    echipament: 'aparat',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Leverage_Shrug/0.jpg', 'Leverage_Shrug/1.jpg'],
    pozitieInitiala:
      'În picioare între mânerele aparatului, brațele întinse, umerii trași în spate, trunchiul drept.',
    pozitieFinala:
      'Umerii ridicați vertical spre urechi, brațele tot întinse, greutatea urcată câțiva centimetri.',
    pasi: [
      'Încarcă aparatul cu greutatea potrivită și așază-te exact între mânere.',
      'Prinde mânerele de sus, coboară șoldurile, ține pieptul sus și privirea înainte.',
      'Ridică-te împingând în călcâie, cu brațele întinse, până stai drept cu umerii trași în spate.',
      'Ridică umerii spre urechi, pe verticală, și fă o pauză scurtă sus.',
      'Coboară controlat umerii la poziția inițială.',
    ],
    tehnica:
      'Aparatul plasează greutatea pe lângă corp, nu în față, deci traseul umerilor e perfect vertical și poți încărca mai mult. Brațele rămân simple cârlige.',
    respiratie: 'Expiră la ridicarea umerilor, inspiră la coborâre.',
    greseli: [
      'Ridici greutatea cu genunchii și șoldurile la fiecare repetare.',
      'Îndoi coatele în loc să ții brațele întinse.',
      'Rotești umerii în cerc sub sarcină mare.',
    ],
    siguranta:
      'Ridică greutatea de pe pini împingând în picioare, cu spatele drept, și coboar-o la fel la final.',
    alternative: ['Barbell_Shrug', 'Dumbbell_Shrug', 'Cable_Shrugs'],
  },
  {
    id: 'Scapular_Pull-Up',
    nume: 'Tracțiuni scapulare la bara fixă',
    grupa: 'trapez',
    muschiPrimari: ['trapez'],
    muschiSecundari: ['spate'],
    echipament: 'corp',
    nivel: 'incepator',
    mecanica: 'izolare',
    poze: ['Scapular_Pull-Up/0.jpg', 'Scapular_Pull-Up/1.jpg'],
    pozitieInitiala:
      'Atârnat de bara fixă cu priză pronație, brațele complet întinse și umerii relaxați, ridicați spre urechi.',
    pozitieFinala:
      'Corpul ridicat câțiva centimetri doar prin coborârea omoplaților, brațele rămase întinse.',
    pasi: [
      'Prinde bara fixă cu palmele orientate înainte și atârnă cu brațele complet întinse.',
      'Fără să îndoi coatele, ridică-te câțiva centimetri coborând omoplații, ca o ridicare de umeri inversă.',
      'Menține poziția o secundă, cu pieptul ușor în sus.',
      'Revino lent la atârnarea pasivă, lăsând umerii să urce din nou.',
    ],
    tehnica:
      'Mișcarea e mică și vine exclusiv din omoplați — coatele rămân întinse tot timpul. E cel mai bun exercițiu pentru a învăța controlul scapular înainte de tracțiuni complete.',
    respiratie: 'Expiră când cobori omoplații, inspiră la revenire.',
    greseli: [
      'Îndoi coatele și faci o tracțiune parțială.',
      'Te legeni pentru a te ridica.',
      'Faci repetările prea rapid, fără să simți omoplații.',
    ],
    siguranta:
      'Dacă priza cedează înainte de trapez, folosește chingi sau fă serii mai scurte; nu te lăsa să cazi de pe bară.',
    alternative: ['Barbell_Shrug', 'Dumbbell_Shrug', 'Pullups'],
  },
  {
    id: 'Clean_Shrug',
    nume: 'Ridicări de umeri explozive cu bara (clean shrug)',
    grupa: 'trapez',
    muschiPrimari: ['trapez'],
    muschiSecundari: ['antebrate', 'umeri'],
    echipament: 'bara',
    nivel: 'incepator',
    mecanica: 'compus',
    poze: ['Clean_Shrug/0.jpg', 'Clean_Shrug/1.jpg'],
    pozitieInitiala:
      'În picioare, bara ținută la nivelul mijlocului coapsei cu priză pronație la lățimea umerilor, spatele drept și trunchiul ușor înclinat înainte.',
    pozitieFinala:
      'Umerii ridicați exploziv spre urechi, bara urcată de-a lungul coapsei, brațele rămase întinse.',
    pasi: [
      'Prinde bara cu priză pronație dublă sau în cârlig, la lățimea umerilor, și adu-o în dreptul mijlocului coapsei.',
      'Ține spatele drept și trunchiul ușor înclinat înainte.',
      'Ridică exploziv umerii spre urechi, fără să îndoi coatele.',
      'Coboară controlat bara la poziția inițială și reia.',
    ],
    tehnica:
      'Deși poți încărca mai mult decât la o aruncare completă, viteza de execuție trebuie să rămână mare — dacă mișcarea încetinește, greutatea e prea mare. Brațele nu trag deloc.',
    respiratie: 'Inspiră înainte de ridicare, expiră la finalul mișcării explozive.',
    greseli: [
      'Îndoi coatele și transformi mișcarea într-un ramat.',
      'Încarci atât de mult încât ridicarea devine lentă.',
      'Te arcuiești pe spate pentru a câștiga câțiva centimetri.',
    ],
    siguranta:
      'Ține coloana neutră și nu folosi greutăți care îți forțează spatele; coboară bara controlat, nu o trânti.',
    alternative: ['Barbell_Shrug', 'Leverage_Shrug', 'Dumbbell_Shrug'],
  },
];
