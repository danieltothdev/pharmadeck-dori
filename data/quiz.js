// Kvíz kérdésbank (2 opciós és 4 opciós) + dinamikus generátor kártyákból
// Minden kérdés egy konkrét kártyához kapcsolódik (cardId) és kategóriához (categoryId)

window.CURATED_QUIZ_4 = [
  // SZÍV ÉS KERINGÉS
  {
    categoryId: "cardio", cardId: "beta-blokkolok", topic: "Interakció & Figyelem",
    q: "Melyik gyógyszerrel TILOS együtt adni a β-blokkolókat a kumulatív negatív inotrop hatás és AV-blokk veszélye miatt?",
    options: ["Verapamil", "Amlodipin", "Hydrochlorothiazid", "Simvastatin"],
    answer: 0,
    explain: "A verapamil és a β-blokkolók egyaránt lassítják az AV-vezetést és csökkentik a szívizom kontraktilitását – együttadásuk súlyos bradycardiát, AV-blokkot és szívelégtelenséget okozhat."
  },
  {
    categoryId: "cardio", cardId: "beta-blokkolok", topic: "Mellékhatás",
    q: "Miért kell különös figyelemmel alkalmazni a β-blokkolókat cukorbetegeknél?",
    options: ["Elfedhetik a hipoglikémia figyelmeztető tüneteit (tachycardia, remegés)", "Súlyos hyperglykaemiát és ketoacidózist okoznak", "Gátolják az inzulin felszívódását a bőrből", "Növelik a metformin tejsavas acidózisát"],
    answer: 0,
    explain: "A β-blokád elfedi a hipoglikémia szimpatikus jelzőtüneteit (szapora pulzus, remegés), miközben a máj β₂-mediált glikogenolízisét is gátolhatja."
  },
  {
    categoryId: "cardio", cardId: "ace-es-arb", topic: "Hatásmechanizmus",
    q: "Mi okozza az ACE-gátlók (pl. enalapril, ramipril) jellegzetes, száraz ingerlő köhögését?",
    options: ["A bradikinin lebontásának gátlása és felszaporodása", "A hörgők β₂-receptorainak blokkolása", "A hisztamin felszabadulása a hízósejtekből", "Az aldoszteron szintjének megemelkedése"],
    answer: 0,
    explain: "Az ACE enzim bontja a bradikinint is. Gátlásakor a bradikinin felszaporodik és száraz köhögést (ritkán angiooedemát) okoz – az ARB-k (-sartan) nem hatnak a bradikininre."
  },
  {
    categoryId: "cardio", cardId: "ace-es-arb", topic: "Kontraindikáció",
    q: "Melyik állapotban okozhatnak az ACE-gátlók akut veseelégtelenséget, ezért ellenjavalltak?",
    options: ["Kétoldali veseartéria-szűkület", "Enyhe nyombélfekély", "Asthma bronchiale", "Köszvény"],
    answer: 0,
    explain: "Kétoldali veseartéria-szűkületben az angiotenzin II szükséges a glomerulus-arteriolák szűkítéséhez és a filtrációs nyomás fenntartásához."
  },
  {
    categoryId: "cardio", cardId: "kalcium-antagonistak", topic: "Mellékhatás",
    q: "Melyik mellékhatás jellemző különösen a dihidropiridin Ca-antagonistákra (pl. amlodipin, nifedipin)?",
    options: ["Bokaoedema és kipirulás (értágulat miatt)", "Száraz ingerlő köhögés", "Fekete széklet", "Hypokalaemia és köszvény"],
    answer: 0,
    explain: "A dihidropiridinek erős arteriolatágító hatása miatt gyakori a bokaoedema, a kipirulás (flush) és a fejfájás."
  },
  {
    categoryId: "cardio", cardId: "diuretikumok", topic: "Interakció",
    q: "Melyik veszélyes ionzavar léphet fel kálium-megtakarító diuretikum (spironolakton, amilorid) és ACE-gátló együttadásakor?",
    options: ["Súlyos hyperkalaemia", "Súlyos hypokalaemia", "Hypocalcaemia", "Metabolikus alkalózis"],
    answer: 0,
    explain: "Mind az ACE-gátló (aldoszteron ↓), mind a kálium-megtakarító diuretikum csökkenti a kálium kiválasztását → életveszélyes hyperkalaemia alakulhat ki!"
  },
  {
    categoryId: "cardio", cardId: "diuretikumok", topic: "Mellékhatás",
    q: "Melyik vizelethajtó csoport nagy dózisú intravénás adása okozhat irreverzibilis süketséget (ototoxicitást)?",
    options: ["Kacsdiuretikumok (pl. furosemid)", "Tiazidok (pl. hydrochlorothiazid)", "Kálium-megtakarítók (pl. spironolakton)", "Ozmotikus diuretikumok (mannit)"],
    answer: 0,
    explain: "A kacsdiuretikumok nagy koncentrációban megváltoztathatják a belső fül endolymphájának elektrolit-összetételét → ototoxicitás."
  },
  {
    categoryId: "cardio", cardId: "szerves-nitratok", topic: "Expediálási szabály",
    q: "Hogyan előzhető meg a szerves nitrátokkal (pl. izoszorbid-dinitrát, nitroglicerin tapasz) szembeni tolerancia?",
    options: ["Napi 8–12 órás nitrátmentes (jellemzően éjszakai) szünet beiktatásával", "Napi 4× azonos dózis folyamatos adásával", "Kálium-kiegészítés párhuzamos szedésével", "Kizárólag étkezés utáni bevétellel"],
    answer: 0,
    explain: "Az éjszakai nitrátmentes szünet lehetővé teszi a szöveti tiol-csoportok és az erek érzékenységének regenerálódását."
  },
  {
    categoryId: "cardio", cardId: "antiarrhythmias-szerek", topic: "Mellékhatás",
    q: "Melyik antiarrhythmiás szerre jellemző a fotoszenzitivitás, a pajzsmirigy-betegség és a pulmonaris alveolitis (tüdőfibrózis)?",
    options: ["Amiodaron (Cordarone)", "Iv. lidocain", "Iv. adenozin", "Propafenon (Rytmonorm)"],
    answer: 0,
    explain: "Az amiodaron (III. osztály) rendkívül hatékony, de számos szervspecifikus mellékhatása (bőr, pajzsmirigy, tüdő, idegrendszer) miatt csak indokolt esetben alkalmazzák."
  },
  {
    categoryId: "cardio", cardId: "szivglikozidok-inotrop", topic: "Interakció",
    q: "Miért fokozza drámaian a diuretikum okozta hypokalaemia a digoxin toxicitását?",
    options: ["A digoxin és a K⁺ ugyanazért a Na⁺/K⁺-ATP-áz kötőhelyért verseng", "A káliumhiány növeli a digoxin felszívódását a gyomorból", "A hypokalaemia leállítja a digoxin májbeli bontását", "A digoxin megköti a szabad káliumot a vérben"],
    answer: 0,
    explain: "Alacsony K⁺-szintnél kevesebb K⁺ verseng a Na⁺/K⁺-ATP-áz kötőhelyéért, így több digoxin kötődik → gyorsan kialakul a digitálisz-intoxikáció."
  },
  // VÉR ÉS ANYAGCSERE
  {
    categoryId: "blood", cardId: "antikoagulansok", topic: "Antidotum",
    q: "Mi a heparin túladagolásának specifikus, azonnali hatású intravénás antidotuma?",
    options: ["Protamin-szulfát", "K-vitamin (phytomenadion)", "Flumazenil", "Desferrioxamin"],
    answer: 0,
    explain: "A bázisos peptid protamin kémiailag közömbösíti az erősen savas heparint. A K-vitamin a kumarinok (warfarin, Syncumar) antidotuma."
  },
  {
    categoryId: "blood", cardId: "trombocita-fibrinolitikumok", topic: "Hatásmechanizmus",
    q: "Miért elegendő napi egyszeri kis dózisú (75–100 mg) acetil-szalicilsav a thrombocyta-aggregáció tartós gátlásához?",
    options: ["Irreverzibilisen gátolja a COX-1-et, és a vérlemezkék sejtmag híján nem tudnak új enzimet gyártani", "Felezési ideje a plazmában több mint 72 óra", "Megköti az összes kalciumot a véráramban", "Közvetlenül aktiválja a plazminogént"],
    answer: 0,
    explain: "A thrombocytáknak nincs sejtmagjuk, így az ASA által irreverzibilisen acetilált COX-1 enzim a vérlemezke teljes 7–10 napos élettartamára inaktív marad."
  },
  {
    categoryId: "blood", cardId: "lipidcsokkentok", topic: "Interakció",
    q: "Melyik lipidcsökkentő kombináció kerülendő a súlyos myositis / myopathia fokozott veszélye miatt?",
    options: ["Statin + Fibrát (pl. gemfibrozil)", "Statin + Epesavkötő gyanta", "Statin + Diéta", "Fibrát + Omega-3"],
    answer: 0,
    explain: "Mind a statinok, mind a fibrátok okozhatnak izomkárosodást (myopathia/myositis) – együttadásuk sokszorosára növeli ennek kockázatát."
  },
  {
    categoryId: "blood", cardId: "anaemia-gyogyszerei", topic: "Figyelem",
    q: "Miért tilos B₁₂-vitamin-hiányban önmagában folsavat adni?",
    options: ["A vérkép (anaemia) javulhat, de a neurológiai idegdegeneráció észrevétlenül, visszafordíthatatlanul romlik!", "A folsav elpusztítja a vörösvértesteket", "A folsav gátolja a vas felszívódását", "A folsav súlyos májkárosodást okoz"],
    answer: 0,
    explain: "A nagy dózisú folsav kijavítja a DNS-szintézist és elfedi a megaloblastos anaemiát, de a B₁₂-függő metil-malonil-CoA mutáz továbbra is blokkolt marad → súlyos idegkárosodás!"
  },
  // VEGETATÍV, SZEM, LÉGUTAK
  {
    categoryId: "autonomic", cardId: "kolinerg-szerek", topic: "Indikáció",
    q: "Melyik gyógyszercsoport a myasthenia gravis tüneti kezelésének alapja (pl. Mestinon – pyridostigmin)?",
    options: ["Kolinészteráz-gátlók", "Muszkarin-antagonisták", "Kompetitív izomrelaxánsok", "β-blokkolók"],
    answer: 0,
    explain: "Myasthenia gravisban autoantitestek csökkentik a motoros véglemez ACh-receptorait; a kolinészteráz-gátlók növelik a szinaptikus ACh-szintet."
  },
  {
    categoryId: "autonomic", cardId: "antikolinerg-szerek", topic: "Kontraindikáció",
    q: "Melyik szembetegségben szigorúan ellenjavalltak a muszkarin-antagonisták (atropin, tropicamid)?",
    options: ["Zárt zugú glaucoma (akut rohamot válthatnak ki!)", "Rövidlátás", "Allergiás kötőhártya-gyulladás", "Száraz szem szindróma"],
    answer: 0,
    explain: "A pupillatágulat (mydriasis) elzárhatja a csarnokzugot, hirtelen, látást veszélyeztető szemnyomás-emelkedést (akut glaucoma rohamot) okozva."
  },
  {
    categoryId: "autonomic", cardId: "szimpatomimetikumok", topic: "Sürgősség",
    q: "Mi az anaphylaxiás sokk legelső, életmentő gyógyszere?",
    options: ["Intramuscularis adrenalin (Tonogen)", "Orális cetirizin", "Inhalációs budesonid", "Intravénás atropin"],
    answer: 0,
    explain: "Anaphylaxiában azonnal im. adrenalin szükséges (10 percenként ismételhető), mert azonnal emeli a vérnyomást és oldja a hörgőgörcsöt; a szteroid csak órák múlva hat."
  },
  {
    categoryId: "autonomic", cardId: "szemeszet-glaucoma", topic: "Figyelem",
    q: "Melyik betegcsoportnál kell kerülni még a szemcsepp formájú timololt (Timoptic) is?",
    options: ["Asthma bronchiale, bradycardia, AV-blokk", "Cukorbetegség nélkül fennálló rövidlátás", "Köszvényes betegek", "Vashiányos anaemiás betegek"],
    answer: 0,
    explain: "A timolol szemcsepp felszívódva a szisztémás keringésbe jut, és asztmásokban hörgőgörcsöt, szívbetegekben bradycardiát okozhat!"
  },
  {
    categoryId: "autonomic", cardId: "asthma-gyogyszerei", topic: "Expediálási szabály",
    q: "Mit kell MINDIG javasolni a betegnek inhalációs kortikoszteroid (pl. Pulmicort, Flixotide) használata után?",
    options: ["Alapos szájöblítést és a víz kiköpését (szájpenész megelőzése)", "Legalább 2 óra koplalást", "Azonnali salbutamol befújást", "Fekvő testhelyzetet 30 percig"],
    answer: 0,
    explain: "A száj- és garatnyálkahártyán lerakódó szteroid lokális immunszuppressziót és Candida albicans okozta szájpenészt (soor) és rekedtséget okozhat."
  },
  {
    categoryId: "autonomic", cardId: "asthma-gyogyszerei", topic: "Különbségtétel",
    q: "Melyik állítás IGAZ a salmeterolra (Serevent)?",
    options: ["Hosszú hatású, de lassan kezd hatni – akut rohamoldásra NEM alkalmas!", "Ez a leggyorsabb akut rohamoldó", "Antikolinerg hatású hörgőtágító", "Inhalációs szteroid gyulladáscsökkentő"],
    answer: 0,
    explain: "Akut asztmás roham oldására a gyors hatású rövid β₂-agonista (salbutamol – Ventolin) való; a salmeterol fenntartó kezelésre szolgál."
  },
  {
    categoryId: "autonomic", cardId: "antihisztaminok", topic: "Interakció",
    q: "Melyik súlyos mellékhatást provokálhatja a terfenadin vagy astemizol, ha makrolid antibiotikummal együtt adják?",
    options: ["Életveszélyes kamrai szív-arrhythmia (QT-megnyúlás)", "Agranulocytosis", "Akut májnekrózis", "Veseelégtelenség"],
    answer: 0,
    explain: "A makrolidok gátolják a CYP450-et, így a terfenadin/astemizol felhalmozódik és súlyos proarrhythmogén hatást vált ki."
  },
  // GYOMOR-BÉL
  {
    categoryId: "gi", cardId: "ppi-es-h2-blokkolok", topic: "Expediálási szabály",
    q: "Mikor és hogyan kell bevenni a protonpumpa-gátlókat (pl. omeprazol, pantoprazol – Controloc)?",
    options: ["Reggel éhgyomorra, étkezés előtt 30 perccel, szétrágás nélkül", "Étkezés közben, alaposan elrágva", "Kizárólag antaciddal egyszerre bevéve", "Csak akut fájdalom esetén, szükség szerint"],
    answer: 0,
    explain: "A PPI savérzékeny (ezért bélben oldódó → szétrágni tilos!) és az étkezéskor aktiválódó protonpumpákat gátolja a leghatékonyabban."
  },
  {
    categoryId: "gi", cardId: "ppi-es-h2-blokkolok", topic: "Interakció",
    q: "Melyik H₂-receptor-blokkoló ismert erős CYP450-gátló hatásáról és ritka antiandrogén (gynaecomastia) mellékhatásáról?",
    options: ["Cimetidin (Histodil)", "Famotidin (Quamatel)", "Pantoprazol (Controloc)", "Sucralfat (Venter)"],
    answer: 0,
    explain: "A cimetidin gátolja a warfarin, phenytoin és theophyllin lebomlását és gyengén antiandrogén hatású – ezért a famotidin vagy a PPI biztonságosabb."
  },
  {
    categoryId: "gi", cardId: "antacidok-gastroprotektiv", topic: "Mellékhatás",
    q: "Melyik gyomorvédő készítmény színezheti ártalmatlanul FEKETÉRE a székletet és a nyelvet?",
    options: ["Bizmut-kelát (De-Nol)", "Omeprazol (Losec)", "Famotidin (Quamatel)", "Alumínium-hidroxid"],
    answer: 0,
    explain: "A bizmutsók feketére színezik a székletet és a fogakat – erre figyelmeztetni kell a beteget, hogy ne ijedjen meg gyomorvérzéstől!"
  },
  {
    categoryId: "gi", cardId: "hashajtok-hasmenesgatlo", topic: "Hatásmechanizmus",
    q: "Miért a loperamid (Imodium) a legmegfelelőbb opiát típusú hasmenésgátló?",
    options: ["Rosszul jut át a vér-agy gáton, így helyben hat a bélben minimális centrális hatással", "Elpusztítja a bélbaktériumokat is", "Fokozza a gyomorürülést", "Egyben elektrolitokat is pótol"],
    answer: 0,
    explain: "A loperamid a bél plexus myentericus μ-receptorain csökkenti a motilitást, de alig penetrál az agyba, így nincs eufória vagy hozzászokás."
  },
  {
    categoryId: "gi", cardId: "ibd-epe-pancreas", topic: "Expediálási szabály",
    q: "Hogyan kell szedni a hasnyálmirigy-enzimpótlókat (pancreatin – pl. Kreon)?",
    options: ["Étkezés közben, a bélben oldódó kapszulát/pelleteket szétrágás nélkül", "Éhgyomorra, lefekvés előtt 2 órával", "Alaposan szétrágva, víz nélkül", "Csak heti egyszer"],
    answer: 0,
    explain: "Az enzimeket a gyomorsav inaktiválja, ezért bélben oldódó formában, szétrágás nélkül, közvetlenül a táplálékkal együtt kell bevenni!"
  },
  // KÖZPONTI IDEGRENDSZER
  {
    categoryId: "cns", cardId: "helyi-erzestelenitok", topic: "Figyelem",
    q: "Miért tilos adrenalint (érösszehúzót) adni a helyi érzéstelenítőhöz ujjak, fül vagy orr blokkolásakor?",
    options: ["Tartós ischaemiát és szöveti elhalást (gangraenát) okozhat a végartériákban", "Azonnal leállítja a légzést", "Közömbösíti a lidocain hatását", "Allergiás anafilaxiát vált ki"],
    answer: 0,
    explain: "A végtagok ujjainál nincsenek kiterjedt kollaterális erek, így az adrenalin okozta érszűkület szövetelhaláshoz vezethet."
  },
  {
    categoryId: "cns", cardId: "neuromuscularis-blokkolok", topic: "Farmakokinetika",
    q: "Melyik izomrelaxáns az első választás súlyos vese- és májbetegek műtétjénél, mert spontán elbomlik a plazmában?",
    options: ["Atracurium (Tracrium)", "Tubocurarin", "Gallamin", "Pancuronium"],
    answer: 0,
    explain: "Az atracurium testhőmérsékleten és fiziológiás pH-n spontán (Hofmann-eliminációval) bomlik, kiürülése független a vesétől és a májtól."
  },
  {
    categoryId: "cns", cardId: "benzodiazepinek-hipnotikumok", topic: "Antidotum",
    q: "Mi a benzodiazepinek (pl. diazepam, alprazolam, midazolam) specifikus kompetitív antagonistája?",
    options: ["Flumazenil (iv.)", "Naloxon (iv.)", "Atropin", "Acetil-cisztein"],
    answer: 0,
    explain: "A flumazenil rövid hatású kompetitív BDZ-receptor antagonista, amely felfüggeszti a benzodiazepin okozta szedációt."
  },
  {
    categoryId: "cns", cardId: "antiepileptikumok", topic: "Indikáció",
    q: "Melyik gyógyszer hatásos KIZÁRÓLAG absence (petit mal) és myoclonusos rohamokban (T-típusú Ca²⁺-csatorna gátlással)?",
    options: ["Ethosuximid (Petnidan, Suxilep)", "Phenytoin (Diphedan)", "Carbamazepin (Tegretol)", "Phenobarbital (Sevenal)"],
    answer: 0,
    explain: "Az ethosuximid a thalamicus neuronok T-típusú Ca²⁺-áramát gátolja; csak absence típusú rohamokban hatásos."
  },
  {
    categoryId: "cns", cardId: "antiepileptikumok", topic: "Farmakokinetika",
    q: "Melyik antiepileptikum bomlik telíthető (0. rendű) májenzimmel, ezért már pici dózisemelés is toxikus vérszintet okozhat?",
    options: ["Phenytoin (Diphedan)", "Gabapentin (Neurontin)", "Lamotrigin (Lamictal)", "Vigabatrin (Sabril)"],
    answer: 0,
    explain: "A phenytoin hidroxilációja telíthető enzimrendszeren zajlik, ezért terápiás vérszint-monitorozás kötelező, és tartósan ínyhipertrófiát is okozhat."
  },
  {
    categoryId: "cns", cardId: "antiparkinson-szerek", topic: "Kombináció",
    q: "Miért adják a levodopát mindig carbidopával (Sinemet) vagy benseraziddal (Madopar) kombinálva?",
    options: ["Gátolják a levodopa perifériás lebomlását → kevesebb hányinger és kisebb dózis jut be az agyba", "Fokozzák a levodopa vesén keresztüli ürülését", "Antikolinerg hatással csökkentik a tremort", "Közvetlen dopamin-agonisták"],
    answer: 0,
    explain: "A carbidopa és benserazid nem jutnak be az agyba, így csak a periférián gátolják a dopa-dekarboxilázt → több levodopa ér el az agyba, kevesebb a hányinger/hipotónia."
  },
  {
    categoryId: "cns", cardId: "neuroleptikumok", topic: "Figyelem",
    q: "Melyik atípusos antipszichotikum mellett KÖTELEZŐ a rendszeres fehérvérsejt-ellenőrzés a potenciálisan végzetes agranulocytosis (1%) miatt?",
    options: ["Clozapin (Leponex)", "Sulpirid (Depral)", "Risperidon (Risperdal)", "Haloperidol"],
    answer: 0,
    explain: "A clozapin szinte soha nem okoz extrapiramidális mozgászavart, de 3%-ban neutropeniát és 1%-ban fatális agranulocytosist válthat ki!"
  },
  {
    categoryId: "cns", cardId: "antidepresszansok-litium", topic: "Interakció",
    q: "Melyik élelmiszer-összetevő válthat ki súlyos hipertóniás krízist („sajt-reakciót”) irreverzibilis MAO-gátlók (pl. phenelzin) szedésekor?",
    options: ["Tiramin (érlelt sajt, vadhús, vörösbor)", "Laktóz (friss tej)", "C-vitamin (citrusfélék)", "Glutén (kenyér)"],
    answer: 0,
    explain: "Gátolt bél/máj MAO mellett a táplálék tiraminja bejut a keringésbe, és tömeges noradrenalin-felszabadulást okozva életveszélyes vérnyomáskiugrást vált ki."
  },
  {
    categoryId: "cns", cardId: "antiemetikumok-migren", topic: "Indikáció",
    q: "Melyik antiemetikum csoport HATÁSTALAN a tengeribetegség okozta hányingerben?",
    options: ["5-HT₃-antagonisták (ondansetron) és D₂-antagonisták", "Muszkarin-antagonisták (hyoscin)", "H₁-antihisztaminok (cinnarizin, dimenhydrinat)", "Vestibularis csillapítók"],
    answer: 0,
    explain: "A tengeribetegség vestibularis pályája kolinerg és hisztaminerg közvetítésű – az ondansetron és metoclopramid itt hatástalan!"
  },
  // FÁJDALOM, GYULLADÁS, HORMONOK
  {
    categoryId: "pain_hormone", cardId: "opioid-analgetikumok", topic: "Tolerancia",
    q: "Mely két opioid-hatáshoz NEM (vagy alig) alakul ki tolerancia tartós kezelés során sem?",
    options: ["Székrekedés és miosis (pupillaszűkület)", "Eufória és szedáció", "Légzésdepresszió és hányinger", "Analgesia és viszketés"],
    answer: 0,
    explain: "A székrekedés és a tűhegy pupilla tartósan megmarad, ezért krónikus opioid terápia mellé MINDIG kell hashajtót rendelni!"
  },
  {
    categoryId: "pain_hormone", cardId: "nsaid-paracetamol-koszveny", topic: "Kontraindikáció",
    q: "Miért NEM alkalmaznak acetil-szalicilsavat (Aspirint) akut köszvényes rohamban?",
    options: ["Kis dózisban gátolja a húgysav vesetubuláris kiválasztását, így emeli a húgysavszintet", "Elpusztítja az allopurinol molekulát", "Lúgosítja a vizeletet és kőképződést okoz", "Közvetlenül kikristályosodik az ízületben"],
    answer: 0,
    explain: "Akut köszvényben indomethacin, naproxen, piroxicam vagy colchicin adandó; az ASA kis dózisban gátolja az urát-szekréciót."
  },
  {
    categoryId: "pain_hormone", cardId: "kortikoszteroidok", topic: "Figyelem",
    q: "Miért nem szabad a tartós szisztémás kortikoszteroid-kezelést (pl. Medrol, Prednisolon) hirtelen abbahagyni?",
    options: ["A mellékvesekéreg elsorvadása miatt életveszélyes akut mellékvese-elégtelenség léphet fel", "Azonnal súlyos allergiás anafilaxiát okoz", "Hirtelen vércukorszint-kiugrást vált ki", "Akut májelégtelenséget okoz"],
    answer: 0,
    explain: "A külső szteroid elnyomja az ACTH-termelést (mellékvese-atrófia). A leállítás után 6–12 hónap is kellhet a normál működés visszatéréséhez, ezért mindig fokozatosan kell csökkenteni!"
  },
  {
    categoryId: "pain_hormone", cardId: "nemi-hormonok-fogamzasgatlok", topic: "Interakció",
    q: "Melyik gyógyszercsoport ronthatja megbízhatatlanra az orális fogamzásgátlók hatását CYP450-enzimindukcióval?",
    options: ["Rifampicin, carbamazepin, phenytoin, phenobarbital", "Paracetamol és ibuprofen", "Omeprazol és famotidin", "Cetirizin és loratadin"],
    answer: 0,
    explain: "Az enziminduktorok (különösen a rifampicin és az antiepileptikumok) felgyorsítják az ösztrogén/progesztogén bontását → nem kívánt terhesség!"
  },
  {
    categoryId: "pain_hormone", cardId: "pajzsmirigy-szerek", topic: "Expediálási szabály",
    q: "Melyik tünet jelentkezésekor kell AZONNAL vérképet nézetni tioamid (Metothyrin, Propycil) szedése alatt?",
    options: ["Torokfájás, láz, szájfekély (agranulocytosis gyanúja!)", "Enyhe álmosság délután", "Fokozott étvágy", "Száraz bőr"],
    answer: 0,
    explain: "A tioamidok ritka (0,1–0,4%), de súlyos mellékhatása az agranulocytosis, amelynek első figyelmeztető jele a torokfájás és a láz."
  },
  {
    categoryId: "pain_hormone", cardId: "antidiabetikumok", topic: "Sürgősség",
    q: "Mit kell adni hipoglikémia esetén olyan cukorbetegnek, aki acarbose-t (Glucobay) szed?",
    options: ["Tiszta glükózt (szőlőcukrot), mert a répacukor lebontását az acarbose gátolja!", "Bármilyen keményítőtartalmú péksüteményt", "Simán egy pohár vizet", "Extra adag metformint"],
    answer: 0,
    explain: "Az acarbose gátolja a vékonybél α-glükozidázait, így a diszacharid (kristálycukor) és keményítő nem tud gyorsan glükózzá bomlani → csak a tiszta szőlőcukor szívódik fel azonnal!"
  },
  // FERTŐZÉSELLENES SZEREK
  {
    categoryId: "antiinfective", cardId: "sejtfalszintezis-gatlok", topic: "Indikáció",
    q: "Melyik súlyos bélfertőzés kezelésére adják a vancomycint kivételesen ORÁLISAN (szájon át)?",
    options: ["Antibiotikum okozta Clostridium difficile pseudomembranosus colitis", "MRSA okozta endocarditis", "Bakteriális meningitis", "Tüdőgyulladás"],
    answer: 0,
    explain: "A vancomycin nem szívódik fel a bélből – szisztémás MRSA-ra iv. adják, orálisan viszont tökéletesen a vastagbélben marad a C. difficile elpusztítására."
  },
  {
    categoryId: "antiinfective", cardId: "feherjeszintezis-gatlok", topic: "Kontraindikáció",
    q: "Miért tilos a tetraciklinek (pl. doxycyclin) alkalmazása 8 év alatti gyermekeknél és terheseknél?",
    options: ["Kalciumhoz kötődve maradandó fogelszíneződést és csontnövekedés-gátlást okoznak", "Súlyos veseelégtelenséget okoznak minden gyermekben", "Hörgőgörcsöt provokálnak", "Elnyomják a pajzsmirigyet"],
    answer: 0,
    explain: "A tetraciklinek beépülnek a fejlődő fogakba és csontokba, maradandó sárgás-barnás elszíneződést és zománchibát okozva."
  },
  {
    categoryId: "antiinfective", cardId: "feherjeszintezis-gatlok", topic: "Mellékhatás",
    q: "Melyik antibiotikum okozhat újszülötteknél végzetes „szürke baba”-szindrómát és ritkán fatális csontvelő-aplasiát?",
    options: ["Chloramphenicol (Chlorocid)", "Amoxicillin (Ospamox)", "Azithromycin (Sumamed)", "Cefuroxim (Zinnat)"],
    answer: 0,
    explain: "Az újszülöttek mája nem tudja elég gyorsan glükuronidálni a chloramphenicolt → kumuláció, sápadtság, puffadás, keringési kollapszus."
  },
  {
    categoryId: "antiinfective", cardId: "nukleinsav-gatlok-ab", topic: "Interakció",
    q: "Melyik antibakteriális és protozoon-ellenes szer szedése alatt szigorúan TILOS az alkoholfogyasztás?",
    options: ["Metronidazol (Klion)", "Amoxicillin (Ospamox)", "Cefaclor (Ceclor)", "Azithromycin (Sumamed)"],
    answer: 0,
    explain: "A metronidazol gátolja az aldehid-dehidrogenázt (diszulfirám-szerű reakció) → alkohollal heves hányást, kipirulást, rosszullétet okoz."
  },
  {
    categoryId: "antiinfective", cardId: "gomba-virus-parazita", topic: "Hatásmechanizmus",
    q: "Minek köszönhető az acyclovir (Zovirax, Telviran) kiváló szelektív toxicitása a herpesvírusokra?",
    options: ["Csak a vírus saját timidin-kináz enzime aktiválja hatékonyan (foszforiláció)", "Csak a bőr felszínén marad meg", "A baktériumok sejtfalát bontja", "Kizárólag a májban aktiválódik"],
    answer: 0,
    explain: "Az egészséges emberi sejtek alig foszforilálják az acyclovirt; a HSV és VZV vírus timidin-kináza aktiválja, ezért a CMV (amelyben nincs ez az enzim) rezisztens rá!"
  },
  // ONKOLÓGIA ÉS TOXIKOLÓGIA
  {
    categoryId: "onco_tox", cardId: "daganatellenes-immunszuppressziv", topic: "Mellékhatás & Védelem",
    q: "Melyik védőanyagot (antidotumot) adják a cyclophosphamid mellé a vérzéses hólyaggyulladás (akrolein) megelőzésére?",
    options: ["MESNA (2-merkapto-etán-szulfonát Na)", "Protamin-szulfát", "Flumazenil", "Pralidoxim"],
    answer: 0,
    explain: "A cyclophosphamid toxikus metabolitja, az akrolein károsítja a húgyhólyagot; a vizeletben megjelenő MESNA megköti és ártalmatlanítja."
  },
  {
    categoryId: "onco_tox", cardId: "daganatellenes-immunszuppressziv", topic: "Figyelem",
    q: "Melyik két citotoxikus szer KIVÉTEL, mert gyakorlatilag NEM okoznak csontvelő-szuppressziót?",
    options: ["Vincristin és Bleomycin", "Cyclophosphamid és Doxorubicin", "Methotrexat és Fluorouracil", "Cisplatin és Chlorambucil"],
    answer: 0,
    explain: "A vincristin főként neurotoxikus, a bleomycin tüdőfibrózist okozhat, de egyik sem okoz klasszikus myeloszuppressziót."
  },
  {
    categoryId: "onco_tox", cardId: "mergezesek-antidotumok", topic: "Antidotum",
    q: "Mi a paracetamol-túladagolás leghatékonyabb, glutation-készletet pótló életmentő antidotuma?",
    options: ["Intravénás acetil-cisztein (8 órán belül adva)", "Intravénás naloxon", "Aktív szén 48 órával később", "Intravénás atropin"],
    answer: 0,
    explain: "A paracetamol toxikus kinon-metabolitját a máj glutationja semlegesíti; az acetil-cisztein (NAC) gyorsan újratölti a glutation-raktárakat."
  },
  {
    categoryId: "onco_tox", cardId: "mergezesek-antidotumok", topic: "Toxikológia",
    q: "Mely anyagokat NEM képes megkötni az aktív szén mérgezés esetén?",
    options: ["Vas, lítium, korrozív savak/lúgok, szerves oldószerek", "Paracetamol és aspirin", "Digoxin és theophyllin", "Carbamazepin és barbiturátok"],
    answer: 0,
    explain: "Az aktív szén hatalmas felületén rengeteg gyógyszert megköt, de a fémsókat (vas, lítium), alkoholokat és maró anyagokat nem abszorbeálja!"
  }
];

window.CURATED_QUIZ_2 = [
  {
    categoryId: "cardio", cardId: "beta-blokkolok", topic: "Igaz vagy Hamis?",
    q: "A kardioszelektív β₁-blokkolók (pl. bizoprolol, metoprolol) asztmás betegeknél teljesen veszélytelenül, bármilyen dózisban adhatók.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explain: "HAMIS! A kardioszelektivitás csak viszonylagos és magasabb dózisban csökken – asztmában még a β₁-szelektív szerek is súlyos hörgőgörcsöt válthatnak ki!"
  },
  {
    categoryId: "cardio", cardId: "ace-es-arb", topic: "Kétválasztós párbaj",
    q: "Melyik vérnyomáscsökkentő csoport NEM okoz jellemzően száraz ingerlő köhögést?",
    options: ["ARB / AT₁-antagonisták (pl. losartan, valsartan)", "ACE-gátlók (pl. enalapril, captopril)"],
    answer: 0,
    explain: "Az ARB-k (-sartan) közvetlenül az AT₁-receptort blokkolják, nem gátolják a bradikinin lebomlását, ezért nem okoznak köhögést."
  },
  {
    categoryId: "cardio", cardId: "diuretikumok", topic: "Igaz vagy Hamis?",
    q: "Beszűkült vesefunkciójú betegben a tiazidok helyett a kacsdiuretikumok (pl. furosemid) maradnak hatásosak.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explain: "IGAZ! A tiazidok hatása csökkent vesefunkciónál elvész, míg a kacsdiuretikumok a Henle-kacson ilyenkor is hatékonyan működnek."
  },
  {
    categoryId: "cardio", cardId: "szerves-nitratok", topic: "Kétválasztós párbaj",
    q: "Melyik érterület tágítása dominál a szerves nitrátoknál (pl. nitroglicerin), ami csökkenti a szív előterhelését?",
    options: ["Vénás kapacitáserek tágítása (preload ↓)", "Kizárólag a veseartériák tágítása"],
    answer: 0,
    explain: "A nitrátok főként a vénákat tágítják (NO → cGMP ↑), ezzel csökkentik a vénás visszaáramlást és a szív oxigénigényét."
  },
  {
    categoryId: "cardio", cardId: "szivglikozidok-inotrop", topic: "Igaz vagy Hamis?",
    q: "A digoxin-túladagolás korai, figyelmeztető tünetei közé tartozik az étvágytalanság, hányinger és hányás.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explain: "IGAZ! A gyomor-bél tünetek gyakran megelőzik az életveszélyes arrhythmiákat – időseknél azonnali digoxin- és K⁺-szint ellenőrzés kell!"
  },
  {
    categoryId: "blood", cardId: "antikoagulansok", topic: "Kétválasztós párbaj",
    q: "Melyik véralvadásgátló adható biztonságosabban terhesség alatt, mert nem jut át a placentán?",
    options: ["Heparin / LMWH (Clexane, Fraxiparine)", "Warfarin / Acenocoumarol (Syncumar)"],
    answer: 0,
    explain: "A kumarinok (warfarin, Syncumar) teratogének és átjutnak a placentán; terhességben heparin / LMWH választandó!"
  },
  {
    categoryId: "blood", cardId: "lipidcsokkentok", topic: "Igaz vagy Hamis?",
    q: "A statinok (pl. simvastatin) biztonságosan szedhetők terhesség alatt a magas koleszterinszint csökkentésére.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explain: "HAMIS! A koleszterin nélkülözhetetlen a normál magzati fejlődéshez, ezért a statinok terhességben szigorúan ellenjavalltak."
  },
  {
    categoryId: "blood", cardId: "anaemia-gyogyszerei", topic: "Kétválasztós párbaj",
    q: "Melyik formában szívódik fel a leghatékonyabban a szájon át adott vas a duodenumból?",
    options: ["Kétértékű ferro (Fe²⁺) sóként", "Fémes elemi vasként"],
    answer: 0,
    explain: "Az aktív transzporthoz a vasnak kétértékű (ferro, Fe²⁺) formában kell jelen lennie (pl. vas-szulfát, vas-glükonát), amit a C-vitamin is segít."
  },
  {
    categoryId: "autonomic", cardId: "kolinerg-szerek", topic: "Igaz vagy Hamis?",
    q: "A neostigmin és a pyridostigmin kvaterner vegyületek, ezért nem jutnak át a vér-agy gáton.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explain: "IGAZ! Ezzel szemben a physostigmin (eserin) tercier amin, így könnyen bejut a központi idegrendszerbe is."
  },
  {
    categoryId: "autonomic", cardId: "szimpatomimetikumok", topic: "Igaz vagy Hamis?",
    q: "A clonidin vérnyomáscsökkentő hirtelen elhagyása súlyos rebound (visszacsapásos) hypertoniát okozhat.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explain: "IGAZ! A centrális α₂-agonista clonidin hirtelen megvonása hirtelen szimpatikus túlsúlyt és veszélyes vérnyomáskiugrást idéz elő."
  },
  {
    categoryId: "autonomic", cardId: "asthma-gyogyszerei", topic: "Kétválasztós párbaj",
    q: "Melyik gyógyszert kell használni akut, hirtelen jelentkező asztmás fulladásos roham oldására?",
    options: ["Rövid hatású inhalációs β₂-agonista (salbutamol – Ventolin)", "Inhalációs kromoglikát vagy salmeterol"],
    answer: 0,
    explain: "Csak a gyors hatású rövid β₂-agonista (salbutamol, fenoterol) oldja azonnal a hörgőgörcsöt; a kromoglikát és a salmeterol megelőzésre való."
  },
  {
    categoryId: "autonomic", cardId: "antihisztaminok", topic: "Kétválasztós párbaj",
    q: "Melyik antihisztamin okoz lényegesen KEVESEBB álmosságot, mert nem jut át a vér-agy gáton?",
    options: ["Cetirizin / Loratadin (Zyrtec, Claritine)", "Chloropyramin / Promethazin (Suprastin, Pipolphen)"],
    answer: 0,
    explain: "A 2. generációs H₁-antagonisták (cetirizin, loratadin) nem penetrálnak az agyba és nincs atropinszerű (antikolinerg) hatásuk sem."
  },
  {
    categoryId: "gi", cardId: "antacidok-gastroprotektiv", topic: "Kétválasztós párbaj",
    q: "Melyik antacid-összetevő okoz jellemzően HASMENÉST, és melyik SZÉKREKEDÉST?",
    options: ["Magnézium → hasmenés; Alumínium → székrekedés", "Alumínium → hasmenés; Magnézium → székrekedés"],
    answer: 0,
    explain: "A magnézium-sók ozmotikus/laxatív hatásúak (hasmenés), az alumínium-sók székrekedést okoznak – ezért kombinálják őket (pl. Maalox, Almagel)!"
  },
  {
    categoryId: "gi", cardId: "hashajtok-hasmenesgatlo", topic: "Igaz vagy Hamis?",
    q: "Akut gyermekkori vagy fertőzéses hasmenésnél a loperamid adása fontosabb, mint a folyadék- és elektrolitpótlás.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explain: "HAMIS! A víz- és elektrolitvesztés pótlása (ORS) mindig elsődleges és életmentő; invazív bakteriális hasmenésben a loperamid tilos is!"
  },
  {
    categoryId: "cns", cardId: "helyi-erzestelenitok", topic: "Kétválasztós párbaj",
    q: "Melyik helyi érzéstelenítő csoportnál GYAKORIBBAK az allergiás túlérzékenységi reakciók?",
    options: ["Észterek (pl. procain – p-aminobenzoesav származék)", "Amidok (pl. lidocain, bupivacain)"],
    answer: 0,
    explain: "Az észterek (procain) bomlása során PABA keletkezik, ami gyakrabban vált ki allergiát; az amidoknál ez nagyon ritka."
  },
  {
    categoryId: "cns", cardId: "neuromuscularis-blokkolok", topic: "Igaz vagy Hamis?",
    q: "A suxamethonium (depolarizáló izomrelaxáns) okozta bénulás neostigminnel gyorsan felfüggeszthető.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explain: "HAMIS! A neostigmin csak a kompetitív blokkolók (pl. vecuronium, atracurium) hatását függeszti fel – a suxamethoniumét éppen elnyújtja!"
  },
  {
    categoryId: "cns", cardId: "benzodiazepinek-hipnotikumok", topic: "Igaz vagy Hamis?",
    q: "A benzodiazepinek szorongás vagy álmatlanság esetén legfeljebb 2–4 hétig javasoltak a tolerancia és dependencia miatt.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explain: "IGAZ! Már rövid tartós szedés után is kialakulhat fizikai függőség és megvonási tünetegyüttes."
  },
  {
    categoryId: "cns", cardId: "antiparkinson-szerek", topic: "Kétválasztós párbaj",
    q: "Melyik hányáscsillapító adható biztonsággal levodopával kezelt Parkinson-kóros betegnek?",
    options: ["Domperidon (Motilium – nem jut be az agyba)", "Metoclopramid (Cerucal – átjut a vér-agy gáton)"],
    answer: 0,
    explain: "A domperidon a vér-agy gáton kívüli CTZ-re hatva csillapítja a hányingert anélkül, hogy az agyi dopaminreceptorokat blokkolná."
  },
  {
    categoryId: "cns", cardId: "antidepresszansok-litium", topic: "Igaz vagy Hamis?",
    q: "Az antidepresszánsok hangulatjavító hatása a bevétel után már 24–48 órán belül teljesen kialakul.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explain: "HAMIS! Bár a visszavétel-gátlás gyors, a klinikai antidepresszáns hatás csak 2–3 hét folyamatos szedés után jelentkezik!"
  },
  {
    categoryId: "pain_hormone", cardId: "opioid-analgetikumok", topic: "Igaz vagy Hamis?",
    q: "Mivel a naloxon felezési ideje rövidebb, mint a morfiné vagy methadoné, túladagoláskor ismételt naloxon-adagokra lehet szükség.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explain: "IGAZ! A beteg a naloxon lecsengése után újra légzésdepresszióba eshet, ezért szoros megfigyelés és ismételt adás szükséges."
  },
  {
    categoryId: "pain_hormone", cardId: "nsaid-paracetamol-koszveny", topic: "Kétválasztós párbaj",
    q: "Melyik szer rendelkezik ERŐS gyulladáscsökkentő hatással az alábbi kettő közül?",
    options: ["Ibuprofen (propionsav NSAID)", "Paracetamol (csak fájdalom- és lázcsillapító)"],
    answer: 0,
    explain: "A paracetamolnak nincs számottevő gyulladáscsökkentő hatása (a gyulladt szövet peroxidjai elnyomják), viszont nem irritálja a gyomrot."
  },
  {
    categoryId: "pain_hormone", cardId: "pajzsmirigy-szerek", topic: "Igaz vagy Hamis?",
    q: "A levothyroxint (Euthyrox, Letrox) érdemes vaskészítménnyel vagy kalciummal egyszerre, reggeli közben bevenni.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explain: "HAMIS! A levothyroxint reggel ÉHGYOMORRA, étkezés előtt 30–60 perccel, vastól és kalciumtól legalább 4 óra eltéréssel kell bevenni!"
  },
  {
    categoryId: "pain_hormone", cardId: "antidiabetikumok", topic: "Kétválasztós párbaj",
    q: "Melyik orális antidiabetikum okoz RITKÁN hipoglikémiát, mert nem fokozza az inzulinfelszabadulást?",
    options: ["Metformin (biguanid)", "Glibenclamid (szulfonilurea)"],
    answer: 0,
    explain: "A metformin a perifériás glükózfelvételt javítja inzulin-kiáramlás nélkül, míg a szulfonilureák (főleg időseknél) súlyos hipoglikémiát okozhatnak."
  },
  {
    categoryId: "antiinfective", cardId: "feherjeszintezis-gatlok", topic: "Igaz vagy Hamis?",
    q: "A doxycyclint (tetraciklin) egy nagy pohár tejjel érdemes bevenni a gyomor védelme érdekében.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explain: "HAMIS! A tej kalciumionjai (valamint a vas és az antacidok) oldhatatlan kelátot képeznek a tetraciklinekkel és gátolják a felszívódást!"
  },
  {
    categoryId: "antiinfective", cardId: "sejtfalszintezis-gatlok", topic: "Kétválasztós párbaj",
    q: "Miért tesznek klavulánsavat az amoxicillin mellé az Augmentin / Aktil készítményekben?",
    options: ["Gátolja a baktériumok β-laktamáz enzimét, megvédve az amoxicillint", "Gyorsítja a gyomorürülést és csökkenti a hasmenést"],
    answer: 0,
    explain: "A klavulánsav β-laktamáz-gátló, így a penicillináz-termelő baktériumok (pl. sok S. aureus, E. coli) ellen is hatásossá teszi az amoxicillint."
  },
  {
    categoryId: "onco_tox", cardId: "daganatellenes-immunszuppressziv", topic: "Igaz vagy Hamis?",
    q: "Reumás ízületi gyulladásban (autoimmun kezelés) a kis dózisú methotrexatot (Trexan) NAPONTA kell bevenni.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explain: "HAMIS – ÉLETVESZÉLYES HIBA! Autoimmun indikációban a methotrexat HETENTE EGYSZER szedendő; a napi téves bevétel halálos csontvelő- és nyálkahártya-toxicitást okoz!"
  },
  {
    categoryId: "onco_tox", cardId: "mergezesek-antidotumok", topic: "Kétválasztós párbaj",
    q: "Melyik az életmentő antidotum szerves foszfát (rovarirtó) mérgezés esetén?",
    options: ["Atropin + korai Pralidoxim", "K-vitamin + Protamin"],
    answer: 0,
    explain: "Az atropin a muszkarin-tüneteket (hörgőváladék, bradycardia) gátolja, a pralidoxim pedig az „öregedés” előtt regenerálja az acetil-kolin-észteráz enzimet."
  }
];

// Dinamikus kérdésgenerátor: kártyák kereskedelmi neveiből és mnemotechnikáiból extra 2 és 4 opciós kérdéseket gyárt
window.buildQuizDeck = function(modeCount, categoryId, desiredLength) {
  const cards = window.PHARMA_CARDS || [];
  const filteredCards = categoryId === "all" ? cards : cards.filter(c => c.categoryId === categoryId);

  const curatedPool = (modeCount === 2 ? window.CURATED_QUIZ_2 : window.CURATED_QUIZ_4)
    .filter(q => categoryId === "all" || q.categoryId === categoryId)
    .map(q => ({ ...q }));

  // Extra dinamikus kérdések a kereskedelmi nevek és indikációk alapján (hogy bármely szűrt kategóriában bőséges legyen!)
  const dynamicPool = [];
  const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);

  filteredCards.forEach(card => {
    if (card.brandNames && card.brandNames.length > 0 && cards.length >= 4) {
      const sampleBrand = card.brandNames[0];
      const firstBrandName = sampleBrand.names.split(",")[0].trim();
      const distractors = shuffle(cards.filter(c => c.id !== card.id)).slice(0, modeCount - 1);
      if (distractors.length === modeCount - 1) {
        const rawOptions = [card.title, ...distractors.map(d => d.title)];
        const indexed = rawOptions.map((text, idx) => ({ text, isCorrect: idx === 0 }));
        const mixed = shuffle(indexed);
        dynamicPool.push({
          categoryId: card.categoryId,
          cardId: card.id,
          topic: "Kereskedelmi név",
          q: `Melyik hatóanyag-csoporthoz tartozik a Magyarországon ismert „${firstBrandName}” (${sampleBrand.generic}) készítmény?`,
          options: mixed.map(m => m.text),
          answer: mixed.findIndex(m => m.isCorrect),
          explain: `A(z) ${firstBrandName} (${sampleBrand.generic}) a(z) „${card.title}” kártya csoportjába tartozik. Fő javallat: ${card.indications[0]}.`
        });
      }
    }

    if (card.indications && card.indications.length > 0 && cards.length >= 4) {
      const distractors = shuffle(cards.filter(c => c.id !== card.id && c.categoryId !== card.categoryId)).slice(0, modeCount - 1);
      if (distractors.length === modeCount - 1) {
        const rawOptions = [card.title, ...distractors.map(d => d.title)];
        const indexed = rawOptions.map((text, idx) => ({ text, isCorrect: idx === 0 }));
        const mixed = shuffle(indexed);
        dynamicPool.push({
          categoryId: card.categoryId,
          cardId: card.id,
          topic: "Mire való?",
          q: `Melyik gyógyszercsoport egyik jellemző alkalmazási területe: „${card.indications[0]}”?`,
          options: mixed.map(m => m.text),
          answer: mixed.findIndex(m => m.isCorrect),
          explain: `${card.title}: ${card.mechanism.simple}`
        });
      }
    }
  });

  // 4-opciós kérdéseknél a válaszlehetőségeket is keverjük meg, hogy ne mindig az A legyen a jó!
  const shuffledCurated = shuffle(curatedPool).map(q => {
    if (modeCount === 2 && q.options[0] === "Igaz" && q.options[1] === "Hamis") {
      return q;
    }
    const items = q.options.map((text, i) => ({ text, correct: i === q.answer }));
    const mixed = shuffle(items);
    return {
      ...q,
      options: mixed.map(m => m.text),
      answer: mixed.findIndex(m => m.correct)
    };
  });

  const combined = [...shuffledCurated, ...shuffle(dynamicPool)];
  return combined.slice(0, Math.min(desiredLength || 10, combined.length));
};
