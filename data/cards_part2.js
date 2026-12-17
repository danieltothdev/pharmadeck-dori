// Kártyák 22–42 (Központi idegrendszer, Fájdalom/Gyulladás/Hormonok, Fertőzésellenes, Onkológia/Toxikológia)
// Forrás: M. J. Neal – Rövid farmakológia (3. átdolgozott magyar kiadás + Függelék)

window.PHARMA_CARDS_PART2 = [
  {
    id: "helyi-erzestelenitok",
    number: "22",
    categoryId: "cns",
    chapter: "5. fejezet",
    title: "Helyi érzéstelenítők",
    badges: ["Amidok (-cain) & Észterek", "Na⁺-csatorna blokkolók"],
    indications: [
      "Felületi, infiltrációs és fogászati érzéstelenítés (lidocain, articain)",
      "Idegblokád, epiduralis és spinalis anesztézia (bupivacain – szülészet!)",
      "Szemészeti cornea-érzéstelenítés (oxybuprocain)",
      "Intravénás regionális anesztézia (Bier-blokk)"
    ],
    mechanism: {
      svg: "nerve",
      text: "Lipofil szabad bázisként bejutnak az axonba, ahol protonálódva belülről blokkolják a feszültségfüggő Na⁺-csatornákat (főleg inaktivált állapotban) → gátolják az akciós potenciál kialakulását. A vékony fájdalomrostok a legérzékenyebbek.",
      simple: "Bemennek az idegrostba, és belülről lezárják a nátrium-kapukat – a fájdalomüzenet egyszerűen nem tud továbbhaladni."
    },
    sideEffects: [
      { icon: "brain", text: "KIR-toxicitás: szedáció, szédülés, nyugtalanság, majd görcsök, kóma" },
      { icon: "heart", text: "Kardiotoxicitás: bradycardia, arrhythmia, vérnyomásesés (főleg bupivacain!)" },
      { icon: "shield", text: "Allergiás reakciók (észtereknél: procain sokkal gyakoribb!)" },
      { icon: "alert", text: "Adrenalinnal együtt végtagi blokknál: szöveti ischaemia!" }
    ],
    watchBefore: [
      "Gyulladt (savas pH-jú) szövetben a helyi érzéstelenítő alig hat (túl sok ionos forma, nem jut be a sejtbe)!",
      "Ujjak, fül, orr, pénisz blokkjánál ADRENALIN (érösszehúzó) TILOS (gangraena veszély)!",
      "Észter-allergiásoknál válassz amid típusú szert (lidocain, articain)"
    ],
    watchAfter: [
      "Lidocain gyors és stabil (~90 perc); bupivacain lassan hat (30 perc), de akár 8 óráig tart",
      "Bupivacain véletlen iv. beadása súlyos, nehezen kezelhető szívmegállást okozhat",
      "Zsibbadás elmúlásáig a beteg ne rágjon / ne igyon forrót (harapási/égési sérülés)"
    ],
    criticalBanner: "Végartériás területeken (ujjak!) adrenalin-hozzáadás TILOS! Az amidok (két „i” a névben: lidocain, bupivacain) ritkán allergizálnak.",
    interactions: [
      "Adrenalin / felypressin lassítja az elszívódást → hosszabb hatástartam és kisebb szisztémás toxicitás.",
      "β-blokkolók és cimetidin csökkentik a lidocain májbeli lebomlását.",
      "Antiarrhythmiás szerekkel (pl. amiodaron, mexiletin) additív kardiotoxicitás."
    ],
    brandNames: [
      { generic: "Lidocain (± adrenalin)", names: "Lidocain 1,2%, Lidocain 2% – Adrenalin inj." },
      { generic: "Articain + adrenalin", names: "Ultracain DS forte, Ultracain hyperbar" },
      { generic: "Bupivacain (± adrenalin)", names: "Marcain, Marcain Spinal, Bucain" },
      { generic: "Procain / Oxybuprocain", names: "Prokain 1%, Humacain szemcsepp" }
    ],
    mnemonic: "„Két i betű = AMID” (lIdocaIn, bupIvacaIn, artIcaIn → máj bontja, ritka allergia). „Egy i = ÉSZTER” (procaIn → pszeudokolinészteráz bontja, gyakoribb allergia)."
  },
  {
    id: "neuromuscularis-blokkolok",
    number: "23",
    categoryId: "cns",
    chapter: "6. fejezet",
    title: "Neuromuscularis blokkolók (Izomrelaxánsok)",
    badges: ["Kompetitív (-curium/-curonium) & Depolarizáló", "Aneszteziológiai szerek"],
    indications: [
      "Sebészeti műtétek alatti vázizom-ellazítás (vecuronium, atracurium, rocuronium)",
      "Gyors endotrachealis intubáció (suxamethonium, rocuronium)",
      "Elektrokonvulzív terápia (ECT) alatti izomkontrakció kivédése"
    ],
    mechanism: {
      svg: "nerve",
      text: "Kompetitív blokkolók: versengenek az ACh-val a motoros véglemez nikotinreceptorán, csatornanyitás nélkül → petyhüdt bénulás (neostigminnel felfüggeszthető!). Suxamethonium (depolarizáló): tartósan depolarizál → kezdeti izomrángás, majd Na⁺-csatorna inaktiváció (neostigmin rontja!).",
      simple: "Kikapcsolják az ideg-izom kapcsolatot a műtőben: az agy tudatát nem érintik (altatni külön kell!), csak az izmokat lazítják el."
    },
    sideEffects: [
      { icon: "wind", text: "Légzőizmok bénulása (mesterséges lélegeztetés kötelező!)" },
      { icon: "flame", text: "Tubocurarin, atracurium: hisztamin-felszabadulás → kipirulás, hipotónia" },
      { icon: "zap", text: "Suxamethonium: izomfájdalom, HYPERKALAEMIA, bradycardia, malignus hyperthermia!" },
      { icon: "heart", text: "Pancuronium / gallamin: vagusblokk → tachycardia" }
    ],
    watchBefore: [
      "Kizárólag iv. adhatók, nem jutnak át a vér-agy gáton és a placentán!",
      "Súlyos vese- és májbetegeknél az ATRACURIUM az első választás (spontán elbomlik a plazmában!)",
      "Atípusos pszeudokolinészteráz-gén (<1:2500): a suxamethonium 6 perc helyett >2 óráig bénít!"
    ],
    watchAfter: [
      "Kompetitív blokk felfüggesztése: NEOSTIGMIN (+ atropin a bradycardia ellen)",
      "Suxamethonium blokk neostigminnel NEM függeszthető fel (sőt mélyíti!)",
      "Égési sérülteknél / izomsérülésnél suxamethonium életveszélyes K⁺-kiáramlást okoz"
    ],
    criticalBanner: "Suxamethoniumnál pszeudokolinészteráz-hiány esetén órákig tartó légzésbénulás (apnoe) léphet fel! Soha nem szabad tudatnélküliség/altatás nélkül adni!",
    interactions: [
      "Inhalációs narkotikumok (különösen enfluran, isofluran) erősen potencírozzák a kompetitív izomrelaxánsokat.",
      "Aminoglikozid antibiotikumok (gentamicin) és Mg²⁺ gátolják az ACh-felszabadulást → megnyújtják a blokádot!",
      "Kolinészteráz-gátlók megfordítják a kompetitív blokkot, de fokozzák a suxamethonium hatását."
    ],
    brandNames: [
      { generic: "Atracurium / Mivacurium", names: "Tracrium, Mivacron" },
      { generic: "Rocuronium / Vecuronium", names: "Esmeron, Norcuron" },
      { generic: "Pipecuronium / Pancuronium", names: "Arduan, Pavulon" },
      { generic: "Suxamethonium", names: "Szukcinil-kolin (kórházi inj.)" }
    ],
    mnemonic: "Atracurium = „Automatikusan elbomlik” (vese/májbetegnek jó!). Suxamethonium = „Sürgős, rövid (3–7 perc), de rángat és K⁺-t szabadít fel”."
  },
  {
    id: "altalanos-erzestelenitok",
    number: "24",
    categoryId: "cns",
    chapter: "23. fejezet",
    title: "Általános érzéstelenítők (Narkotikumok)",
    badges: ["Intravénás indukció & Inhalációs fenntartás", "RAS gátlás"],
    indications: [
      "Anesztézia gyors bevezetése (iv. propofol, thiopental, ketamin)",
      "Műtéti altatás fenntartása (sevofluran, isofluran, enfluran, halothan)",
      "Fájdalomcsillapítás és vivőgáz (N₂O – dinitrogén-oxid + O₂, pl. szülészet)",
      "Gyermekanesztézia, sürgősségi rövid beavatkozás (ketamin)"
    ],
    mechanism: {
      svg: "brain",
      text: "Elsődlegesen a reticularis aktiváló rendszer (RAS) és a szinaptikus transzmisszió reverzíbilis gátlásával (GABA_A-fokozás, ioncsatorna/membrán-hatás) hoznak létre öntudatvesztést. Az iv. szerek hatása a redisztribúció miatt ér véget gyorsan.",
      simple: "A gyors iv. szer másodpercek alatt „lekapcsolja” a tudatot, a belélegzett gáz pedig stabilan altatásban tartja a beteget."
    },
    sideEffects: [
      { icon: "wind", text: "Légzésdepresszió, vérnyomásesés (myocardialis depresszió)" },
      { icon: "alert", text: "Halothan: ritka, de halálos májnekrózis (ismételt adásnál!) és arrhythmia" },
      { icon: "brain", text: "Ketamin: ébredési hallucinációk, rémálmok" },
      { icon: "pill", text: "Posztoperatív hányinger-hányás (propofolnál ritka!)" }
    ],
    watchBefore: [
      "Szűk terápiás szélesség! Premedikáció: BDZ (szorongás), atropin/hyoscin (vagus/nyálzás), opioid, antiemetikum",
      "Halothan ismételt alkalmazása kerülendő a súlyos hepatitis veszélye miatt!",
      "Enfluran epilepsziásoknál görcstevékenységet okozhat"
    ],
    watchAfter: [
      "Vér/gáz arány: minél ALACSONYABB (pl. N₂O: 0,47), annál GYORSABB az elalvás és ébredés!",
      "Propofol: gyors, tiszta ébredés hányinger nélkül (széles körben preferált)",
      "Isofluran alig metabolizálódik (0,2%) és nem érzékenyíti a szívet adrenalinra"
    ],
    criticalBanner: "Halothan érzékenyíti a szívizmot a katecholaminokra (adrenalin → szívmegállás!) és ismételve májnekrózist okozhat!",
    interactions: [
      "Halothan + adrenalin infiltráció: súlyos kamrai arrhythmia és szívmegállás veszélye!",
      "Opioidok (fentanyl, alfentanil) és BDZ-k csökkentik a szükséges narkotikum-dózist, de fokozzák a légzésdepressziót.",
      "Inhalációs narkotikumok potencírozzák a neuromuscularis blokkolókat."
    ],
    brandNames: [
      { generic: "Propofol / Thiopental", names: "Diprivan, Recofol, Trapanal" },
      { generic: "Ketamin / Fentanyl", names: "Calypsol, Fentanyl inj., Rapifen" },
      { generic: "Sevofluran / Isofluran", names: "Sevorane, Forane" },
      { generic: "Halothan", names: "Narcotan" }
    ],
    mnemonic: "Alacsony vér/gáz oldékonyság = Gyors altatás (N₂O gyors, Halothan lassú). Propofol = „Profi, tiszta ébredés hányinger nélkül”."
  },
  {
    id: "benzodiazepinek-hipnotikumok",
    number: "25",
    categoryId: "cns",
    chapter: "24., 31. fejezet",
    title: "Anxiolitikumok & Hipnotikumok (BDZ)",
    badges: ["Benzodiazepinek · Z-szerek · Buspiron", "GABA_A-modulátorok"],
    indications: [
      "Akut szorongásos állapotok, pánikroham (alprazolam, diazepam, lorazepam)",
      "Álmatlanság rövid távú kezelése (zolpidem, zopiclon, temazepam, nitrazepam)",
      "Status epilepticus (iv. diazepam, clonazepam) és endoszkópos szedáció (midazolam)",
      "Alkoholmegvonás (diazepam, chlormethiazol); nem szedatív szorongásoldás (buspiron)"
    ],
    mechanism: {
      svg: "brain",
      text: "A BDZ-k a GABA_A/Cl⁻-csatorna specifikus moduláló helyéhez kötődve fokozzák a GABA affinitását és a Cl⁻-csatorna nyitási gyakoriságát → hiperpolarizáció. (Barbiturátok a nyitás időtartamát nyújtják, ezért sokkal veszélyesebbek!)",
      simple: "Felerősítik az agy természetes „fékjét” (GABA) – oldódik a szorongás, ellazulnak az izmok, eljön az alvás."
    },
    sideEffects: [
      { icon: "moon", text: "Álmosság, éberség csökkenése, másnapi „másnaposság” (hosszú hatásúaknál)" },
      { icon: "alert", text: "Időseknél ataxia, zavartság, ESÉSVESZÉLY!" },
      { icon: "brain", text: "Tanulási/memóriazavar (anterográd amnézia – midazolam)" },
      { icon: "shield", text: "Tolerancia és FIZIKAI DEPENDENCIA (elvonás: szorongás, álmatlanság, görcs!)" }
    ],
    watchBefore: [
      "Szorongásra és alvászavarra MAX. 2–4 HÉTIG alkalmazhatók a függőség miatt!",
      "COPD / légzési elégtelenség, alvási apnoe, myasthenia gravis: légzésdepresszió veszélye!",
      "Tartós szorongásra inkább SSRI/antidepresszáns vagy buspiron (nem okoz függőséget, 2 hét alatt hat)"
    ],
    watchAfter: [
      "Tartós szedés után CSAK FOKOZATOSAN szabad elhagyni (elvonási tünetek ellen)!",
      "Diazepam aktív metabolitjának t₁/₂-je akár 200 óra is lehet → kumuláció időseknél!",
      "Túladagolás specifikus antidotuma: iv. FLUMAZENIL (rövid hatású!)"
    ],
    criticalBanner: "ALKOHOLLAL együtt szigorúan TILOS (életveszélyes légzésdepresszió)! Max. 2–4 hétig szedhető, hirtelen elhagyni tilos!",
    interactions: [
      "Alkohol, opioidok, barbiturátok, szedatív antihisztaminok: additív/szinergista KIR- és légzésdepresszió!",
      "CYP-gátlók (cimetidin, erythromycin) megnyújtják az oxidatív úton bomló BDZ-k (diazepam, alprazolam) hatását.",
      "Lorazepam és temazepam csak glükuronidálódik → nincs aktív metabolit, májbetegeknél/időseknél biztonságosabb."
    ],
    brandNames: [
      { generic: "Alprazolam / Diazepam", names: "Xanax, Frontin, Alprox, Seduxen, Stesolid" },
      { generic: "Midazolam / Nitrazepam / Cinolazepam", names: "Dormicum, Eunoctin, Gerodorm" },
      { generic: "Zolpidem / Zopiclon (Z-szerek)", names: "Stilnox, Imovane" },
      { generic: "Buspiron / Tofisopam", names: "Spitomin, Anxiron, Grandaxin" }
    ],
    mnemonic: "„LOT” (Lorazepam, Oxazepam, Temazepam) = Nincs aktív metabolit → „Laza az idősek májának”. Antidotum: Flumazenil!"
  },
  {
    id: "antiepileptikumok",
    number: "26",
    categoryId: "cns",
    chapter: "25. fejezet",
    title: "Antiepileptikumok",
    badges: ["Na⁺-gátlók · GABA-fokozók · T-Ca²⁺-gátlók", "Monoterápia az alapelv"],
    indications: [
      "Tónusos-clonusos (grand mal) és parciális rohamok: carbamazepin, valproát, phenytoin, lamotrigin",
      "Absence (petit mal) rohamok: ethosuximid, valproát",
      "Status epilepticus: iv. diazepam, clonazepam, chlormethiazol infúzió",
      "Kiegészítő terápia: lamotrigin, gabapentin, vigabatrin"
    ],
    mechanism: {
      svg: "nerve",
      text: "1) Inaktivált Na⁺-csatornák stabilizálása (phenytoin, carbamazepin, lamotrigin, valproát) → nagyfrekvenciás kisülések gátlása. 2) GABA-gátlás fokozása (valproát, vigabatrin, BDZ, phenobarbital). 3) Thalamicus T-típusú Ca²⁺-csatorna blokk (ethosuximid, valproát → absence).",
      simple: "Csak a túl gyorsan, kórosan „tüzelő” idegsejteket csillapítják le, miközben a normális agyműködést igyekeznek meghagyni."
    },
    sideEffects: [
      { icon: "brain", text: "Ataxia, nystagmus, kettős látás (diplopia), álmosság" },
      { icon: "alert", text: "Phenytoin: ínyhipertrófia, hirsutismus, telíthető (0. rendű!) kinetika!" },
      { icon: "pill", text: "Valproát: súlygyarapodás, átmeneti hajhullás, ritkán fatális HEPATOTOXICITÁS" },
      { icon: "baby", text: "TERATOGENITÁS: velőcsőzáródási rendellenesség (valproát, carbamazepin)!" }
    ],
    watchBefore: [
      "Fogamzóképes nőknél teratogenitás (különösen valproát!) – folsavpótlás és tervezés!",
      "Monoterápia előnyösebb (kevesebb interakció és mellékhatás)",
      "Epilepsziásoknál görcsöt provokálhat: fenotiazinok, TCA, egyes antihisztaminok, kinolonok!"
    ],
    watchAfter: [
      "Phenytoin szérumszint-mérés kötelező (telíthető enzim → pici dózisemelés is toxicitást okoz!)",
      "Hirtelen elhagyni TILOS → status epilepticust provokálhat!",
      "Carbamazepinnél ritka agranulocytosis (láz, torokfájás esetén vérkép!)"
    ],
    criticalBanner: "Carbamazepin, phenytoin és phenobarbital ERŐS MÁJENZIM-INDUKTOROK: tönkretehetik a fogamzásgátlók és a warfarin hatását!",
    interactions: [
      "Carbamazepin, phenytoin, phenobarbital → CYP450-INDUKCIÓ: csökkentik az orális fogamzásgátlók (terhesség!), a warfarin és a theophyllin hatását!",
      "Erythromycin, cimetidin, chloramphenicol gátolják a carbamazepin/phenytoin lebomlását → neurotoxicitás.",
      "Phenytoin és antiepileptikumok folsavhiányt okozhatnak."
    ],
    brandNames: [
      { generic: "Carbamazepin", names: "Tegretol, Tegretol CR, Neurotop, Timonil" },
      { generic: "Valproát (Na / sav)", names: "Depakine Chrono, Convulex, Orfiril" },
      { generic: "Lamotrigin / Gabapentin", names: "Lamictal, Neurontin" },
      { generic: "Phenytoin / Clonazepam / Ethosuximid", names: "Diphedan, Rivotril, Petnidan, Suxilep" }
    ],
    mnemonic: "„E”thosuximid = „E”lrévedés (absence, T-Ca²⁺). Phenytoin = „Puffadt íny + Pici emelés = Nagy ugrás (0. rendű kinetika)”."
  },
  {
    id: "antiparkinson-szerek",
    number: "27",
    categoryId: "cns",
    chapter: "26. fejezet",
    title: "Antiparkinson szerek",
    badges: ["Dopaminerg & Antikolinerg szerek", "Levodopa · Selegilin · Agonisták"],
    indications: [
      "Parkinson-kór (mozgásszegénység, rigiditás, nyugalmi tremor) fő terápiája: Levodopa + perifériás DDC-gátló",
      "Levodopa-hatás potencírozása, késleltetése: MAO-B-gátló (selegilin)",
      "Késői fluktuációk („on-off”, „wearing-off”): dopamin-agonisták (ropinirol, bromocriptin, sc. apomorphin)",
      "Tremor-domináns vagy neuroleptikum okozta dystonia: antikolinerg (biperiden)"
    ],
    mechanism: {
      svg: "brain",
      text: "A nigrostriatalis dopaminhiányt pótolják: a levodopa átjut a vér-agy gáton és ott dopaminná alakul; a carbidopa/benserazid a perifériás átalakulást gátolja (kevesebb hányinger, kisebb dózis). A selegilin gátolja a dopamin lebontását (MAO-B).",
      simple: "A dopamin nem fér be az agy kapuján, ezért „álruhában” (levodopa) küldik be, a carbidopa pedig vigyáz, hogy ne bomoljon el idő előtt."
    },
    sideEffects: [
      { icon: "pill", text: "Hányinger, hányás (CTZ-izgalom → domperidon segít, metoclopramid TILOS!)" },
      { icon: "brain", text: "Pszichiátriai tünetek: élénk álmok, hallucinációk, zavartság" },
      { icon: "zap", text: "Dyskinesiák, 5 év után „on-off” és „end-of-dose” ingadozás" },
      { icon: "alert", text: "Orthostaticus hipotónia; antikolinergeknél memóriazavar, szájszárazság" }
    ],
    watchBefore: [
      "Antikolinerg szerek időseknél/demenseknél zavartságot és hallucinációt okoznak!",
      "Neuroleptikumok (dopamin-antagonisták) Parkinson-tüneteket okoznak és rontják a betegséget",
      "Bromocriptin hyperprolactinaemia és acromegalia kezelésére is használatos"
    ],
    watchAfter: [
      "Levodopa-kezelés hányingerére DOMPERIDON adható (nem jut az agyba!), metoclopramid NEM!",
      "Hirtelen megvonás (különösen antikolinergek és levodopa) drasztikusan rontja a tüneteket",
      "Magas fehérjetartalmú étel gátolhatja a levodopa felszívódását és agyi bejutását"
    ],
    criticalBanner: "Parkinsonos betegnél metoclopramid és típusos antipszichotikumok ADÁSA TILOS (blokkolják az agyi D₂-receptorokat)!",
    interactions: [
      "Nem szelektív MAO-gátlók + levodopa: súlyos hypertoniás krízis! (A szelektív MAO-B-gátló selegilin biztonságos!)",
      "Metoclopramid, haloperidol, fenotiazinok: közvetlenül antagonizálják a levodopa hatását.",
      "B₆-vitamin (piridoxin) gyorsítja a levodopa perifériás lebomlását (DDC-gátló jelenlétében ez kivédhető)."
    ],
    brandNames: [
      { generic: "Levodopa + Carbidopa", names: "Sinemet, Sinemet CR, Duellin" },
      { generic: "Levodopa + Benserazid", names: "Madopar, Madopar HBS" },
      { generic: "Selegilin / Entakapon", names: "Jumex, Comtan" },
      { generic: "Ropinirol / Bromocriptin / Amantadin", names: "Requip, Parlodel, PK-Merz, Viregyt-K" },
      { generic: "Biperiden (antikolinerg)", names: "Akineton" }
    ],
    mnemonic: "„Madopar & Sinemet = Levodopa testőrrel.” Hányingerre csak Domperidon (kint marad!), mert a metoclopramid bent rontja a Parkinsont!"
  },
  {
    id: "neuroleptikumok",
    number: "28",
    categoryId: "cns",
    chapter: "27. fejezet",
    title: "Neuroleptikumok (Antipszichotikumok)",
    badges: ["Típusos (D₂-blokk) & Atípusos (D₂/D₄ + 5-HT₂)", "Schizophrenia · Pszichózis"],
    indications: [
      "Schizophrenia és akut pszichotikus állapotok (hallucinációk, téveszmék – pozitív tünetek)",
      "Akut mánia és súlyos agitáció csillapítása",
      "Terápiarezisztens schizophrenia (clozapin – szigorú vérképkontrollal!)",
      "Hosszú távú fenntartó kezelés (1–4 hetes depó injekciók)"
    ],
    mechanism: {
      svg: "brain",
      text: "A mesolimbikus/mesocorticalis pályák D₂-dopaminreceptorainak gátlásával csökkentik a pszichotikus tüneteket (hatás csak hetek alatt!). A nigrostriatalis D₂-blokk mozgászavarokat, a tuberoinfundibularis D₂-blokk prolaktin-emelkedést okoz.",
      simple: "Lejjebb tekerik a túlpörgött dopamin-hangerőt a limbikus rendszerben – de mellékhatásként a mozgás- és hormonpályákat is érinthetik."
    },
    sideEffects: [
      { icon: "zap", text: "Extrapiramidális (EPS): parkinsonismus, akut dystonia, akathisia, TARDIV DYSKINESIA!" },
      { icon: "droplet", text: "Endokrin (prolaktin ↑): galactorrhoea, gynaecomastia, menstruációs zavar, hízás" },
      { icon: "alert", text: "Clozapin: AGRANULOCYTOSIS (1% fatális!), neutropenia (3%)" },
      { icon: "moon", text: "Szedáció, orthostaticus hipotónia (α₁), szájszárazság (M-blokk)" }
    ],
    watchBefore: [
      "Clozapin (Leponex) CSAK más szerekre rezisztens esetben, KÖTELEZŐ rendszeres fehérvérsejt-ellenőrzéssel!",
      "Epilepsziásoknál csökkentik a görcsküszöböt (főleg fenotiazinok)",
      "Időseknél erős antikolinerg/orthostaticus hatás → elesés- és zavartságveszély"
    ],
    watchAfter: [
      "Akut dystonia (görcsös nyak/szemmozgás) iv. antikolinerg szerrel (biperiden/benztropin) oldható",
      "A tardiv dyskinesia (arc/nyelv akaratlan mozgása) irreverzibilis lehet – korai felismerés!",
      "Hagyományosan magas a relapsus (>66%), ha a beteg abbahagyja a gyógyszert"
    ],
    criticalBanner: "Clozapin (Leponex) mellett láz, torokfájás = azonnali vérkép (agranulocytosis)! Atípusos szerek sokkal ritkábban okoznak EPS-t.",
    interactions: [
      "Levodopa és dopamin-agonisták hatását kölcsönösen antagonizálják!",
      "Alkohol, benzodiazepinek, opioidok: fokozott szedáció és orthostaticus hipotónia.",
      "Antikolinerg szerekkel összeadódó szájszárazság, székrekedés, vizeletretenció; thioridazin + QT-nyújtók: arrhythmia."
    ],
    brandNames: [
      { generic: "Haloperidol / Chlorpromazin (típusos)", names: "Haloperidol, Hibernal, Tisercin" },
      { generic: "Clozapin (atípusos)", names: "Leponex" },
      { generic: "Risperidon / Olanzapin / Quetiapin", names: "Risperdal, Zyprexa, Seroquel" },
      { generic: "Sulpirid / Thioridazin / Depók", names: "Depral, Melleril, Fluanxol-Depot, Cisordinol" }
    ],
    mnemonic: "4 dopamin-pálya: Mesolimbikus = Gyógyít; Nigrostriatalis = EPS (remegés/merevség); Tuberoinfundibularis = Prolaktin ↑. Clozapin = „Csak vérképpel!”"
  },
  {
    id: "antidepresszansok-litium",
    number: "29",
    categoryId: "cns",
    chapter: "28. fejezet",
    title: "Antidepresszánsok & Lítium",
    badges: ["SSRI · TCA · SNRI · MAOI · Lítium", "Hatás: 2–3 hét múlva!"],
    indications: [
      "Depresszió első vonalbeli kezelése: SSRI-k (fluoxetin, sertralin, paroxetin, citalopram)",
      "Depresszió + szorongás / krónikus fájdalom: TCA (amitriptylin), SNRI (venlafaxin)",
      "Atípusos depresszió, fóbiák: RIMA (moclobemid) / MAOI",
      "Bipoláris zavar és mánia profilaxisa: LÍTIUM (vagy carbamazepin)"
    ],
    mechanism: {
      svg: "brain",
      text: "Növelik a szinaptikus 5-HT és/vagy noradrenalin szintet: az SSRI szelektíven a 5-HT visszavételét, a TCA/SNRI mindkettőt gátolja; a MAOI a lebontást blokkolja. A klinikai javulás 2–3 hét alatt, receptor-átrendeződéssel (down-reguláció) alakul ki.",
      simple: "Több szerotonint és noradrenalint hagynak a szinaptikus résben – az agynak 2–3 hét kell, mire áthangolja magát jobb kedélyre."
    },
    sideEffects: [
      { icon: "pill", text: "SSRI: hányinger, GI-panaszok, alvászavar, szexuális zavar (kevés vegetatív!)" },
      { icon: "heart", text: "TCA: antikolinerg (szájszárazság, vizeletretenció), hipotónia, TÚLADAGOLÁSBAN HALÁLOS KARDIO- ÉS GÖRCSTOXICITÁS!" },
      { icon: "alert", text: "MAOI: tiraminos ételekkel (érlelt sajt, vörösbor) „SAJT-REAKCIÓ” (hipertóniás krízis!)" },
      { icon: "droplet", text: "Lítium (0,5–1,0 mM!): kéztremor, polyuria/polydipsia, hypothyreosis; >2 mM görcs, kóma!" }
    ],
    watchBefore: [
      "Szívbetegségben és öngyilkossági kockázatnál TCA kerülendő (kardiotoxikus!) → SSRI választandó!",
      "Minden antidepresszáns csökkentheti a görcsküszöböt epilepsziában",
      "Lítiumnál rendszeres szérumszint- (0,5–1,0 mM), vese- és pajzsmirigy-ellenőrzés kötelező!"
    ],
    watchAfter: [
      "Tájékoztasd a beteget: a hatás csak 2–3 hét múlva jelentkezik, ne hagyja abba korán!",
      "Hirtelen megvonás (főleg MAOI, SSRI) hányingert, szédülést, pánikot okoz → fokozatos leépítés!",
      "Mianserin időseknél agranulocytosist és aplasticus anaemiát okozhat"
    ],
    criticalBanner: "SSRI + MAOI vagy Pethidin + MAOI = ÉLETVESZÉLYES szerotonin-szindróma / hyperpyrexia! Lítium + tiazid/NSAID = súlyos Lítium-mérgezés!",
    interactions: [
      "MAOI + tiramin (sajt, vadhús, alkohol) vagy ephedrin (náthaszerek): súlyos HYPERTONIÁS KRÍZIS! (Moclobemidnél enyhébb, reverzíbilis).",
      "MAOI + Pethidin vagy SSRI: hyperpyrexia, delírium, kóma – szigorúan TILOS (kimosódási idő kell váltáskor)!",
      "Lítium + tiazid/kacsdiuretikum vagy NSAID: csökken a lítium kiürülése → ÉLETVESZÉLYES LÍTIUM-TOXICITÁS!"
    ],
    brandNames: [
      { generic: "Fluoxetin / Sertralin / Paroxetin", names: "Prozac, Floxet, Deprexin, Zoloft, Seroxat" },
      { generic: "Citalopram / Venlafaxin", names: "Seropram, Efectin" },
      { generic: "Amitriptylin / Imipramin / Clomipramin", names: "Teperin, Melipramin, Anafranil" },
      { generic: "Moclobemid / Mianserin / Lítium", names: "Aurorix, Tolvon, Liticarb" }
    ],
    mnemonic: "SSRI = „Szívbarát, de 2–3 hét türelem”. TCA = „Túl sok mellékhatás + Túl veszélyes túladagolva (QRS ↑)”. Lítium = „0,5–1,0 mM, só- és vízegyensúlyra figyelj!”"
  },
  {
    id: "antiemetikumok-migren",
    number: "30",
    categoryId: "cns",
    chapter: "22., 30. fejezet",
    title: "Antiemetikumok & Migrénellenes szerek",
    badges: ["5-HT₃ · D₂ · H₁/M-antagonisták", "Triptánok (5-HT₁D-agonisták)"],
    indications: [
      "Kemoterápia és műtét okozta súlyos hányás: 5-HT₃-antagonisták (ondansetron, granisetron) + dexamethason",
      "Gyógyszer/migrén okozta hányinger: D₂-antagonisták (metoclopramid, domperidon)",
      "Tengeribetegség / Menière-szédülés: hyoscin, dimenhydrinat, cinnarizin, betahistin",
      "Akut migrénes roham oldása: triptánok (sumatriptan, zolmitriptan, rizatriptan)"
    ],
    mechanism: {
      svg: "brain",
      text: "A CTZ-ben (vér-agy gáton kívül!) D₂ és 5-HT₃ receptorok vannak; a vestibularis pályában H₁ és muszkarin receptorok → a hányás okának megfelelő szert kell választani! A triptánok a cranialis erek 5-HT₁D receptorain érszűkületet okoznak.",
      simple: "A kemoterápiás hányást az 5-HT₃ gátló fogja meg, az utazási rosszullétet a H₁/M-gátló; a triptán pedig visszaszűkíti a migrénben kitágult agyi ereket."
    },
    sideEffects: [
      { icon: "pill", text: "Ondansetron: fejfájás, székrekedés (nincs EPS!)" },
      { icon: "zap", text: "Metoclopramid / prochlorperazin: akut dystonia, extrapiramidális tünetek" },
      { icon: "moon", text: "Hyoscin / antihisztaminok: álmosság, szájszárazság, homályos látás" },
      { icon: "heart", text: "Triptánok / ergotamin: mellkasi szorítás, coronaria-spasmus!" }
    ],
    watchBefore: [
      "Antiemetikumot lehetőleg a diagnózis tisztázása után adj (ne fedjen el pl. bélelzáródást)!",
      "Triptánok és ergotamin koszorúér-betegségben, kezeletlen hypertoniában ELLENJAVALLTAK!",
      "Terhességben antiemetikum csak makacs hányásnál (promethazinról van legtöbb adat)"
    ],
    watchAfter: [
      "A hányást sokkal könnyebb MEGELŐZNI, mint leállítani (kemoterápia/utazás előtt időben beadni!)",
      "Tengeribetegségben a D₂- és 5-HT₃-antagonisták HATÁSTALANOK!",
      "Menière-kórban a betahistin csökkenti a belső fül (endolympha) nyomását"
    ],
    criticalBanner: "Utazási betegségre 5-HT₃ és D₂-gátló hatástalan! Koszorúér-betegnek triptán és ergotamin TILOS!",
    interactions: [
      "Triptánok + ergotamin vagy MAOI / SSRI: vazospazmus és szerotonin-szindróma veszélye (24 óra szünet ergotamintól!).",
      "Ondansetron + dexamethason kombináció kivédi a cisplatin okozta súlyos hányást.",
      "Metoclopramid migrénben fokozza a fájdalomcsillapítók felszívódását."
    ],
    brandNames: [
      { generic: "Ondansetron / Granisetron", names: "Zofran, Emetron, Kytril" },
      { generic: "Betahistin / Cinnarizin", names: "Betaserc, Stugeron" },
      { generic: "Sumatriptan / Zolmitriptan / Rizatriptan", names: "Imigran, Zomig, Maxalt, Naramig" },
      { generic: "Ergotamin / Dihidroergotamin", names: "Kefalgin, Neomigran" }
    ],
    mnemonic: "„Kemó → -setron (5-HT₃); Hajó → Hyoscin/Daedalon (M/H₁); Migrén → -triptan (5-HT₁D érszűkítő).”"
  },
  {
    id: "opioid-analgetikumok",
    number: "31",
    categoryId: "pain_hormone",
    chapter: "29., 31. fejezet",
    title: "Opioid analgetikumok",
    badges: ["Erős (Morfin, Fentanyl) & Gyenge (Codein, Tramadol)", "μ-receptor agonisták"],
    indications: [
      "Erős, tompa zsigeri (visceralis), posztoperatív és daganatos fájdalmak (morfin, fentanyl, pethidin)",
      "Enyhe-közepes fájdalmak (tramadol, dihydrocodein, codein)",
      "Köhögéscsillapítás és hasmenésgátlás (codein)",
      "Opioid-függők fenntartó/elvonó kezelése (orális methadon)"
    ],
    mechanism: {
      svg: "pain",
      text: "Az endogén opioid peptideket utánozva főként a μ-receptorokat aktiválják az agytörzsben és a gerincvelő hátsó szarvában → K⁺-csatorna nyitás (hiperpolarizáció) és Ca²⁺-gátlás → elnyomják a felszálló fájdalomjelzést.",
      simple: "Bekapcsolják a test saját, legmagasabb szintű fájdalomkapuját – a fájdalomjel elakad a gerincvelőnél és az agytörzsben."
    },
    sideEffects: [
      { icon: "wind", text: "LÉGZÉSDEPRESSZIÓ (legveszélyesebb túladagolási tünet!)" },
      { icon: "pill", text: "Makacs székrekedés (ehhez NEM alakul ki tolerancia!)" },
      { icon: "eye", text: "Miosis (tűhegy pupilla – pethidinnél nem!), szedáció, hányinger" },
      { icon: "alert", text: "Tolerancia, dependencia, epegörcs (Oddi-sphincter spasmus), viszketés" }
    ],
    watchBefore: [
      "Légzési elégtelenség, akut asztmás roham, fejsérülés (emeli a koponyaűri nyomást!): fokozott veszély!",
      "Daganatos betegeknél a túlzott óvatosság miatti alulkezelés szakmai hiba",
      "Codein hatásának alapja, hogy ~10%-a morfinná alakul a májban (CYP2D6)"
    ],
    watchAfter: [
      "Tartós opioid mellé MINDIG kiegészítő hashajtó (és eleinte antiemetikum) szükséges!",
      "Túladagolás hármasa: kóma + tűhegy pupilla + légzésdepresszió → iv. NALOXON!",
      "A naloxon rövidebb hatású, mint a morfin/methadon → ISMÉTELT adás szükséges lehet!"
    ],
    criticalBanner: "Túladagolás antidotuma: iv. NALOXON (buprenorphinnál nehezen fordítható!). Pethidin + MAOI = HALÁLOS interakció!",
    interactions: [
      "Pethidin + MAO-gátlók: delírium, hyperpyrexia, görcsök, légzésdepresszió – SZIGORÚAN TILOS!",
      "Alkohol, benzodiazepinek, altatók: életveszélyes additív légzésdepresszió!",
      "Co-proxamol (dextropropoxifen + paracetamol) túladagolás kettős veszély: légzésdepresszió + májnekrózis."
    ],
    brandNames: [
      { generic: "Morfin", names: "MST Continus, M-Eslon, Morphinum HCl inj." },
      { generic: "Fentanyl / Pethidin", names: "Durogesic TTS tapasz, Dolargan" },
      { generic: "Tramadol", names: "Contramal, Tramadol" },
      { generic: "Codein / Dihydrocodein / Methadon", names: "Talvosilen (+paracetamol), DHC Continus, Depridol" }
    ],
    mnemonic: "Opioidhoz mindenhez alakul ki tolerancia, KIVÉVE kettőhöz: „Miosis és Székrekedés (Mindig Szükséges hashajtó!)”."
  },
  {
    id: "nsaid-paracetamol-koszveny",
    number: "32",
    categoryId: "pain_hormone",
    chapter: "32., 44. fejezet",
    title: "NSAID-ok, Paracetamol & Köszvény",
    badges: ["COX-gátlók · Analgetikum · Köszvény", "Ibuprofen · Diclofenac · Allopurinol"],
    indications: [
      "Fájdalom, láz, mozgásszervi és ízületi gyulladások (ibuprofen, naproxen, diclofenac, meloxicam)",
      "Nem gyulladásos fájdalom és láz, gyomorérzékenyeknek: PARACETAMOL",
      "Akut köszvényes roham: indomethacin, naproxen, colchicin (ASA TILOS!)",
      "Köszvény profilaxis (húgysavcsökkentés): allopurinol"
    ],
    mechanism: {
      svg: "pain",
      text: "NSAID-ok: gátolják a ciklooxigenáz (COX-1 és COX-2) enzimet → csökken a prosztaglandin-szintézis (COX-2 = gyulladáscsökkentés, COX-1 = gyomor- és vesekárosodás!). Paracetamol: centrális hatás, nincs gyomorirritáció, nincs gyulladásgátlás. Allopurinol: xantin-oxidáz gátló.",
      simple: "Elzárják a fájdalom- és gyulladáshírnök prosztaglandinok gyártását – de ezzel sajnos a gyomor és a vese védőpajzsát is gyengítik."
    },
    sideEffects: [
      { icon: "alert", text: "Gyomorfekély, vérzés, perforáció (főleg időseknél, piroxicam, indomethacin)" },
      { icon: "droplet", text: "Nephrotoxicitás: Na⁺/vízretenció, veseelégtelenség, hyperkalaemia" },
      { icon: "wind", text: "Asztmás roham provokálása (bronchospasmus), bőrkiütés" },
      { icon: "flame", text: "Paracetamol túladagolás (>10 g): FATÁLIS MÁJNEKRÓZIS (48–72 óra múlva)!" }
    ],
    watchBefore: [
      "Aktív fekély, szívelégtelenség, vesebetegség, ASA-indukált asztma: NSAID kerülendő!",
      "Propionsavak (ibuprofen, naproxen) a legkisebb mellékhatású első választású NSAID-ok",
      "Köszvényben ASA TILOS (kis dózisban gátolja a húgysav ürülését és rohamot provokál!)"
    ],
    watchAfter: [
      "NSAID-ot étkezés után, a legrövidebb ideig; magas GI-kockázatnál PPI vagy misoprostol védelemmel!",
      "Paracetamol max. napi adagja felnőttnek 4 g (alkoholistáknál/májbetegeknél jóval kevesebb!)",
      "Paracetamol mérgezés antidotuma: iv. ACETIL-CISZTEIN (8 órán belül a leghatásosabb!)"
    ],
    criticalBanner: "Paracetamol túladagolás eleinte tünetmentes, majd 48–72 óra múlva halálos májnekrózist okoz → azonnali vérszintmérés + iv. Acetil-cisztein!",
    interactions: [
      "NSAID + antikoagulánsok / szteroidok / SSRI: többszörösére nő a gyomor-bél vérzés veszélye!",
      "NSAID + ACE-gátló + diuretikum („Triple Whammy”): akut veseelégtelenség kockázata!",
      "NSAID + Lítium vagy Methotrexat: csökken a kiürülésük → súlyos toxicitás! Allopurinol fokozza a mercaptopurin/azathioprin toxicitását."
    ],
    brandNames: [
      { generic: "Ibuprofen / Naproxen", names: "Nurofen, Algoflex, Apranax, Naprosyn" },
      { generic: "Diclofenac / Meloxicam / Piroxicam", names: "Cataflam, Voltaren, Flector, Movalis, Hotemin" },
      { generic: "Paracetamol / Metamizol", names: "Panadol, Rubophen, Efferalgan, Algopyrin" },
      { generic: "Allopurinol / Colchicin", names: "Milurit, Colchicum-Dispert" }
    ],
    mnemonic: "„COX-2 = Gyulladás; COX-1 = Gyomor + Vese védelem.” Paracetamol kíméli a gyomrot, de túladagolva elégeti a májat (glutation-hiány → NAC pótolja)!"
  },
  {
    id: "kortikoszteroidok",
    number: "33",
    categoryId: "pain_hormone",
    chapter: "33. fejezet",
    title: "Kortikoszteroidok",
    badges: ["Glükokortikoidok & Mineralokortikoidok", "Prednisolon · Medrol · Dexamethason"],
    indications: [
      "Súlyos gyulladásos és autoimmun kórképek (RA, colitis ulcerosa, asthma, ekcéma)",
      "Allergiás reakciók, anafilaxia (iv. hydrocortison), agyi ödéma (dexamethason)",
      "Szervtranszplantáció kilökődésgátlás, leukémiák/lymphomák",
      "Mellékvese-elégtelenség (Addison-kór) pótlása: hydrocortison + fludrocortison"
    ],
    mechanism: {
      svg: "hormone",
      text: "Átjutnak a sejtmembránon, citoplazmatikus receptorukkal a sejtmagba lépnek, és a génátírást módosítják: fokozzák a lipokortin szintézisét → gátolják a foszfolipáz-A₂-t → blokkolják a prosztaglandinok és leukotriének képződését, és elnyomják a T-sejtes immunválaszt.",
      simple: "A sejtmag „vezérlőpultján” állítják le egyszerre a gyulladás és az immunrendszer összes támadási parancsát."
    },
    sideEffects: [
      { icon: "alert", text: "Cushing-kép: holdvilágarc, törzsi hízás, lila striák, vékony bőr" },
      { icon: "droplet", text: "Hyperglykaemia/diabetes, hypertonia, ödéma, hypokalaemia" },
      { icon: "bone", text: "Osteoporosis, izomsorvadás, gyermekeknél növekedésgátlás" },
      { icon: "shield", text: "Fertőzések elfedése/reaktiválása (TBC!), gyomorfekély, cataracta, pszichózis" }
    ],
    watchBefore: [
      "Dexamethason és betamethason nem okoz sóvisszatartást → ideális agyi ödémában!",
      "Helyi szteroidok (inhaláció, krém) minimális szisztémás mellékhatással bírnak",
      "Aktív fekély, kezeletlen fertőzés, diabetes, osteoporosis esetén szoros mérlegelés"
    ],
    watchAfter: [
      "Szisztémás szteroidot REGGEL (8 óra körül) érdemes bevenni (fiziológiás ritmus)",
      "Tartós kezelésnél HIRTELEN ABBAHAGYNI TILOS → életveszélyes MELLÉKVESE-ELÉGTELENSÉG!",
      "Mellékvese-szuppresszió leállítás után 6–12 hónapig tarthat (műtétnél/stressznél extra szteroid kell!)"
    ],
    criticalBanner: "Tartós szteroid-kezelést CSAK FOKOZATOSAN szabad elhagyni! Elfedheti a súlyos fertőzések (láz, gyulladás) jeleit!",
    interactions: [
      "NSAID-okkal együtt: erősen megemelkedett gyomor-bél fekély és vérzés kockázata (PPI védelem!).",
      "Kacs- és tiazid diuretikumokkal: összeadódó hypokalaemia!",
      "Antidiabetikumok és vérnyomáscsökkentők hatását gyengítik (vércukor és RR emelkedik)."
    ],
    brandNames: [
      { generic: "Methylprednisolon / Prednisolon", names: "Medrol, Solu-Medrol, Depo-Medrol, Prednisolon" },
      { generic: "Dexamethason / Betamethason", names: "Oradexon, Celestone, Diprophos" },
      { generic: "Hydrocortison / Fludrocortison", names: "Solu-Cortef, Cortef, Astonin-H" },
      { generic: "Lokális bőr-szteroidok", names: "Elocom, Dermovate, Locoid, Ftorocort, Advantan" }
    ],
    mnemonic: "„CUSHING”: Cukor ↑, Ulcus, Súly/Striák, Hypertonia, Infekciók, Növekedésgátlás/Csontritkulás, Glaukóma/Katarakta. Elhagyni csak lépcsőzve!"
  },
  {
    id: "nemi-hormonok-fogamzasgatlok",
    number: "34",
    categoryId: "pain_hormone",
    chapter: "34. fejezet",
    title: "Nemi hormonok & Fogamzásgátlók",
    badges: ["Ösztrogének · Progesztogének · Androgének", "Kombinált & Mini tabletták"],
    indications: [
      "Hormonális fogamzásgátlás (kombinált tabletta: 21+7 nap; mini-pill: folyamatos progesztogén)",
      "Posztmenopauzás hormonpótlás (hőhullám, osteoporosis megelőzése)",
      "Meddőség ovuláció-indukciója (antiösztrogén: clomifen; gonadotropinok)",
      "Hypogonadismus pótlás (tesztoszteron); emlőrák (tamoxifen); BPH (finasterid)"
    ],
    mechanism: {
      svg: "hormone",
      text: "A kombinált fogamzásgátlók negatív feedback-kel gátolják a hypothalamus GnRH → hypophysis FSH/LH szekrécióját → elmarad az ovuláció, plusz megváltozik az endometrium és a méhnyaknyák. A mini-pill főként a méhnyaknyák sűrítésével véd.",
      simple: "A kombinált tabletta „elaltatja” a peteérésért felelős hormoncsúcsot, a progesztogén pedig áthatolhatatlanná teszi a nyákdugót."
    },
    sideEffects: [
      { icon: "alert", text: "THROMBOEMBOLIA (ösztrogén-függő, 3. gen. desogestrel/gestoden magasabb kockázat!)" },
      { icon: "pill", text: "Áttöréses vérzés, emlőfeszülés, hányinger, fejfájás, súlygyarapodás" },
      { icon: "flame", text: "Cholestaticus icterus, vaginalis candidiasis, hangulatváltozás" },
      { icon: "shield", text: "Önálló tartós ösztrogén (progeszteron nélkül): endometrium carcinoma ↑!" }
    ],
    watchBefore: [
      "Korábbi thrombosis, DOHÁNYZÁS (>35 év), hypertonia, migrén aurával: ösztrogén ellenjavallt!",
      "Intakt méhű nőnél hormonpótlásban ösztrogén mellé MINDIG progesztogén is kell (méhrák ellen)!",
      "Anabolikus szteroidok nőknél visszafordíthatatlan maszkulinizációt, májkárosodást okoznak"
    ],
    watchAfter: [
      "Hányás vagy súlyos hasmenés a tabletta bevétele után csökkentheti a fogamzásgátló védelmet!",
      "Mini-progesztogén tablettát naponta pontosan azonos órában kell szedni",
      "Clomifen/gonadotropin kezelésnél 20–30%-kal nő az ikerterhesség esélye"
    ],
    criticalBanner: "Enziminduktorok (rifampicin, carbamazepin, phenytoin) és bizonyos antibiotikumok RONTJÁK a fogamzásgátló hatását → kiegészítő védekezés kell!",
    interactions: [
      "CYP-induktorok (rifampicin, carbamazepin, phenytoin, phenobarbital): felgyorsítják az ösztrogén lebomlását → NEM KÍVÁNT TERHESSÉG!",
      "Szélesspektrumú antibiotikumok: megszakíthatják az enterohepatikus körforgást → csökkenhet az ösztrogénszint!",
      "Dohányzás + kombinált fogamzásgátló: hatványozott mélyvénás thrombosis és stroke kockázat!"
    ],
    brandNames: [
      { generic: "Kombinált fogamzásgátlók", names: "Marvelon, Mercilon, Novynette, Femoden, Meliane, Rigevidon, Diane 35" },
      { generic: "Ösztrogének / Progesztogének", names: "Estrofem, Estraderm TTS, Ovestin, Duphaston, Utrogestan, Norcolut" },
      { generic: "Ovuláció-indukció", names: "Clostilbegyt (clomifen), Gonal-F, Choragon" },
      { generic: "Androgén / Prosztata", names: "Andriol, Proviron, Omnic, Proscar" }
    ],
    mnemonic: "„Ösztrogén = Ovuláció-gátlás + Összealvadás (thrombosis!).” Intakt méhhez Ösztrogén + Progeszteron párban jár!"
  },
  {
    id: "pajzsmirigy-szerek",
    number: "35",
    categoryId: "pain_hormone",
    chapter: "35. fejezet",
    title: "Pajzsmirigy-gyógyszerek",
    badges: ["Szubsztitúció (T₄/T₃) & Antitireoid (Tioamidok)", "Euthyrox · Metothyrin"],
    indications: [
      "Hypothyreosis (alulműködés, myxoedema) pótlása: orális levothyroxin (T₄)",
      "Myxoedemás kóma sürgősségi ellátása: iv. liothyronin (T₃) + hydrocortison",
      "Hyperthyreosis (Graves-kór) gátlása: thiamazol/carbimazol, propylthiouracil",
      "Thyreotoxicus krízis: propranolol + jód (Lugol) + tioamid + hydrocortison"
    ],
    mechanism: {
      svg: "hormone",
      text: "A T₄ (prohormon) a periférián aktív T₃-má alakulva sejtmag-receptorokon serkenti az alapanyagcserét és a fehérjeszintézist. A tioamidok (thiamazol, PTU) a peroxidáz gátlásával blokkolják a jódbeépülést és a hormonszintézist (hatásuk 3–4 hét, mire a raktár kiürül!).",
      simple: "Alulműködésben a levothyroxin „felpörgeti a kazánt”; túlműködésben a tioamid elzárja az új hormon gyártását."
    },
    sideEffects: [
      { icon: "alert", text: "Tioamidok: ritkán AGRANULOCYTOSIS (0,1–0,4% – torokfájás, láz!) és bőrkiütés" },
      { icon: "heart", text: "Levothyroxin túladagolás: tachycardia, angina, izzadás, fogyás, osteoporosis" },
      { icon: "zap", text: "Kezdeti túl gyors T₄-dózis időseknél anginát/infarktust provokálhat!" },
      { icon: "pill", text: "Jód: csak átmenetileg hat (műtéti előkészítés/krízis), tartósan nem alkalmas" }
    ],
    watchBefore: [
      "Tioamid indításakor MINDIG figyelmeztesd a beteget: TOROKFÁJÁS, LÁZ, SZÁJFEKÉLY → azonnali vérkép!",
      "Idős vagy szívbeteg hypothyreosisos betegnél a levothyroxint KIS DÓZISSAL, lassan szabad emelni",
      "Újszülöttkori szűrés és azonnali T₄-pótlás megelőzi a visszafordíthatatlan kretenizmust"
    ],
    watchAfter: [
      "Levothyroxint REGGEL, ÉHGYOMORRA, egy pohár vízzel, reggeli előtt 30–60 perccel kell bevenni!",
      "Dózisbeállítás nyomon követése: plazma TSH-szint (4–6 hét kell az egyensúlyhoz)",
      "Hyperthyreosis tüneteit (remegés, tachycardia) addig propranolollal enyhítik, míg a tioamid hat"
    ],
    criticalBanner: "Levothyroxint éhgyomorra, vaspótlótól és kalciumtól 4 órára kell bevenni! Tioamidnál torokfájás = azonnali vérkép (agranulocytosis)!",
    interactions: [
      "Vas, kalcium, magnézium-antacidok, sucralfat, cholestyramin: megkötik a levothyroxint a bélben (legalább 4 óra szünet!).",
      "Levothyroxin fokozza a warfarin (Syncumar) antikoaguláns hatását (gyorsabb alvadási faktor bomlás).",
      "Amiodaron magas jódtartalma miatt hipo- és hyperthyreosist is okozhat."
    ],
    brandNames: [
      { generic: "Levothyroxin (T₄)", names: "Euthyrox, Letrox, L-Thyroxin Henning" },
      { generic: "Levothyroxin + Liothyronin", names: "Thyreotom" },
      { generic: "Thiamazol / Propylthiouracil", names: "Metothyrin, Propycil" },
      { generic: "Calcitonin (parathyreoid)", names: "Miacalcic, Calco" }
    ],
    mnemonic: "„Euthyrox = Egyedül, Éhgyomorra!” Tioamid = „Torokfájásnál Tüstént vérkép!” T₄ lassú (prohormon), T₃ gyors (kómában!)."
  },
  {
    id: "antidiabetikumok",
    number: "36",
    categoryId: "pain_hormone",
    chapter: "36. fejezet",
    title: "Antidiabetikumok (Inzulin & Orális szerek)",
    badges: ["Inzulinok · Metformin · Szulfonilureák · Acarbose", "1-es & 2-es típusú DM"],
    indications: [
      "1-es típusú (IDDM) diabetes és ketoacidosis: INZULIN (életmentő!)",
      "2-es típusú (NIDDM) első választás, főleg túlsúlynál: METFORMIN (biguanid)",
      "2-es típusú DM (működő β-sejtekkel): szulfonilureák (gliclazid, glimepirid, glibenclamid)",
      "Étkezés utáni (postprandialis) vércukorcsúcs csökkentése: acarbose"
    ],
    mechanism: {
      svg: "pancreas",
      text: "Inzulin: tirozin-kináz receptoron fokozza a sejtek glükózfelvételét és gátolja a lipolízist. Szulfonilureák: zárják a β-sejt K_ATP-csatornáit → depolarizáció → Ca²⁺ ↑ → inzulinfelszabadulás! Metformin: fokozza a perifériás glükózfelvételt (nem emeli az inzulint → ritka hipoglikémia). Acarbose: gátolja a bél α-glükozidázát.",
      simple: "A szulfonilurea „kifacsarja” az inzulint a hasnyálmirigyből; a metformin kinyitja a sejtek ajtaját a cukor előtt; az acarbose lassítja a keményítő bontását."
    },
    sideEffects: [
      { icon: "alert", text: "Inzulin & szulfonilureák: HIPOGLIKÉMIA (remegés, izzadás, kóma!)" },
      { icon: "pill", text: "Metformin: hányinger, hasmenés, ritkán fatális TEJSAVAS ACIDÓZIS!" },
      { icon: "wind", text: "Acarbose: erős puffadás, flatulencia, hasi görcs" },
      { icon: "droplet", text: "Inzulin injekció helyén: lipohypertrophia (helyváltoztatás kell!)" }
    ],
    watchBefore: [
      "Metformin súlyos veseelégtelenségben, hypoxiában, kontrasztanyagos vizsgálatnál (tejsavas acidózis!) felfüggesztendő!",
      "Szulfonilureák 1-es típusú DM-ben, műtétnél, súlyos fertőzésnél ellenjavalltak → inzulin kell!",
      "Időseknél hosszú hatású szulfonilurea (glibenclamid) súlyos, elhúzódó hipoglikémiát okozhat"
    ],
    watchAfter: [
      "Acarbose-t az étkezés ELSŐ FALATJÁVAL kell bevenni (hipoglikémiát mellette csak tiszta SZŐLŐCUKORRAL lehet rendezni, répacukorral nem!)",
      "Metformint étkezés közben/után vedd be (kevesebb GI-panasz!)",
      "Inzulin beadási helyét forgatni kell; bontatlan patron hűtőben tárolandó"
    ],
    criticalBanner: "Acarbose mellett fellépő hipoglikémiában CSAK tiszta glükóz (szőlőcukor) hat, a normál kristálycukor lebontását az acarbose gátolja!",
    interactions: [
      "β-blokkolók elfedik a hipoglikémia tüneteit (tachycardia, tremor) és késleltetik a vércukor visszatérését!",
      "Alkohol + metformin: fokozott tejsavas acidózis és hipoglikémia veszélye!",
      "Kortikoszteroidok és tiazidok emelik a vércukorszintet → antidiabetikum-dózis igazítása kellhet."
    ],
    brandNames: [
      { generic: "Inzulinok (gyors / közepes / kevert)", names: "Actrapid, Humulin R/N/M3, Humalog, Insulatard, Mixtard" },
      { generic: "Metformin", names: "Merckformin, Adimet" },
      { generic: "Gliclazid / Glimepirid / Glibenclamid", names: "Diaprel, Amaryl, Gilemal, Glucobene" },
      { generic: "Acarbose", names: "Glucobay" }
    ],
    mnemonic: "„Metformin = Mérsékli a súlyt, nem okoz hipót, de vesére/tejsavra figyelj!” „Glucobay = Glükózt (szőlőcukrot) adj hipónál, ne répacukrot!”"
  },
  {
    id: "sejtfalszintezis-gatlok",
    number: "37",
    categoryId: "antiinfective",
    chapter: "38., 45. fejezet",
    title: "Sejtfalszintézis-gátlók (β-laktámok & Vanco)",
    badges: ["Penicillinek · Cefalosporinok · Vancomycin", "Baktericid antibiotikumok"],
    indications: [
      "Légúti, fül-orr-gégészeti, húgyúti fertőzések (amoxicillin, co-amoxiclav, cefuroxim)",
      "Streptococcus tonsillitis, syphilis, reumás láz (benzylpenicillin, phenoxymethylpenicillin)",
      "Súlyos kórházi fertőzések, meningitis, Pseudomonas (ceftriaxon, ceftazidim, piperacillin)",
      "MRSA fertőzések (iv. vancomycin) és C. difficile pseudomembranosus colitis (ORÁLIS vancomycin!)"
    ],
    mechanism: {
      svg: "bacteria",
      text: "A β-laktámok (penicillinek, cefalosporinok) a D-ala-D-ala szerkezeti analógjaként gátolják a transzpeptidázt → elmarad a peptidoglikán sejtfal keresztkötése → ozmotikus sejtlízis (baktericid!). A klavulánsav gátolja a bakteriális β-laktamázt.",
      simple: "Szétverik a baktérium védő „páncélját” (sejtfalát), amitől a kórokozó szétpukkad – az emberi sejteknek nincs sejtfala, ezért nagyon biztonságosak."
    },
    sideEffects: [
      { icon: "shield", text: "Hiperszenzitivitás: bőrkiütés, urticaria, ritkán halálos ANAPHYLAXIS (75%-ért a penicillin felel!)" },
      { icon: "pill", text: "Hasmenés, bélflóra-károsodás, C. difficile colitis (főleg co-amoxiclav, cefalosporin)" },
      { icon: "ear", text: "Vancomycin: nephrotoxicitás és ototoxicitás (süketség)" },
      { icon: "brain", text: "Extrém nagy penicillin dózis (veseelégtelenség): encephalopathia, görcs" }
    ],
    watchBefore: [
      "MINDIG kérdezz rá a PENICILLIN-ALLERGIÁRA! (Cefalosporinokkal ~5–10% keresztallergia lehet!)",
      "Penicillin-allergia esetén makrolid (pl. clarithromycin, azithromycin) választható",
      "A benzylpenicillin savérzékeny → csak parenterálisan adható; az amoxicillin jobban szívódik fel, mint az ampicillin"
    ],
    watchAfter: [
      "Az antibiotikum-kúrát a tünetek elmúlása után is VÉGIG KELL SZEDNI (rezisztencia ellen)!",
      "Probiotikum szedése javasolt (az antibiotikumtól 2–3 óra eltéréssel)",
      "Orális vancomycin nem szívódik fel → pont ezért ideális bélbeli C. difficile colitisre!"
    ],
    criticalBanner: "Penicillin-allergia mindig kikérdezendő (anaphylaxis veszély)! Klavulánsav (Augmentin) megvédi az amoxicillint a β-laktamáz enzimektől.",
    interactions: [
      "Probenecid gátolja a penicillinek és cefalosporinok vesetubuláris kiválasztását → megnyújtja a hatásukat.",
      "Szélesspektrumú penicillinek (amoxicillin) csökkenthetik az orális fogamzásgátlók enterohepatikus körforgását.",
      "Gentamicin + penicillin/vancomycin szinergista hatású súlyos Streptococcus endocarditisben."
    ],
    brandNames: [
      { generic: "Amoxicillin / + Klavulánsav", names: "Ospamox, Amoxicillin, Augmentin, Aktil" },
      { generic: "Penicillin V / G", names: "Ospen, Vegacillin, Penicillin inj., Retardillin" },
      { generic: "Cefuroxim / Cefaclor / Ceftriaxon", names: "Zinnat, Zinacef, Ceclor, Rocephin, Suprax" },
      { generic: "Vancomycin / Meropenem", names: "Vancocin, Vancomycin, Meronem, Tienam" }
    ],
    mnemonic: "„-cillin & Cef- = Sejtfal-rombolók (Allergiára kérdezz rá!).” Vancomycin = „Vésztartalék MRSA-ra (iv.) és C. difficile-re (szájon át)!”"
  },
  {
    id: "feherjeszintezis-gatlok",
    number: "38",
    categoryId: "antiinfective",
    chapter: "39. fejezet",
    title: "Fehérjeszintézis-gátló antibiotikumok",
    badges: ["Makrolidok · Tetraciklinek · Aminoglikozidok", "30S & 50S riboszóma-gátlók"],
    indications: [
      "Makrolidok: penicillin-allergiások alternatívája, atípusos tüdőgyulladás (Mycoplasma, Legionella), Chlamydia",
      "Tetraciklinek (doxycyclin): intracelluláris kórokozók (Chlamydia, Rickettsia, Lyme), akne",
      "Aminoglikozidok (gentamicin, amikacin): súlyos Gram-negatív kórházi fertőzések (csak parenterálisan!)",
      "Chloramphenicol: csak tartalékszer (tífusz, H. influenzae meningitis)"
    ],
    mechanism: {
      svg: "bacteria",
      text: "Szelektíven gátolják a bakteriális riboszómát (50S/30S vs. humán 60S/40S). 30S-gátlók: tetraciklinek (tRNS kötődés ↓) és aminoglikozidok (hibás mRNS-olvasás, baktericid!). 50S-gátlók: makrolidok (transzlokáció ↓) és chloramphenicol (peptidil-transzferáz ↓).",
      simple: "Elakasztják a baktérium „fehérjegyárát” (riboszómáját), így a baktérium nem tud szaporodni vagy hibás fehérjéket gyártva elpusztul."
    },
    sideEffects: [
      { icon: "ear", text: "Aminoglikozidok: OTOTOXICITÁS (VIII. agyideg) és NEPHROTOXICITÁS!" },
      { icon: "sun", text: "Tetraciklinek: fogelszíneződés, csontnövekedés-gátlás, fényérzékenység, soor!" },
      { icon: "pill", text: "Makrolidok: GI-panaszok (erythromycin > clarithromycin/azithromycin)" },
      { icon: "alert", text: "Chloramphenicol: fatális aplasticus anaemia (1:40 000), „szürke baba”-szindróma!" }
    ],
    watchBefore: [
      "Tetraciklinek (doxycyclin) 8 ÉV ALATT, TERHESSÉGBEN és SZOPTATÁSKOR SZIGORÚAN TILOSAK!",
      "Aminoglikozidok MYASTHENIA GRAVISBAN ellenjavalltak (gátolják a neuromuscularis átvitelt!)",
      "Aminoglikozidoknál szérumszint-mérés kötelező (szűk terápiás index, vesén ürül!)"
    ],
    watchAfter: [
      "Doxycyclint BŐSÉGES VÍZZEL, állva/ülve vedd be (nyelőcső-fekély ellen!), és kerüld a napozást!",
      "Doxycyclint TEJTERMÉKTŐL, vastól, kalciumtól, antacidtól 2–3 óra távolságra szedd!",
      "Azithromycin t₁/₂-je 40–60 óra → elég 3 napos kúra vagy egyszeri adag Chlamydiára"
    ],
    criticalBanner: "Tetraciklin 8 év alatt és terhességben TILOS, tejtermékkel/vassal ne vedd be! Makrolidok (erythro/clarithromycin) erős CYP450-gátlók!",
    interactions: [
      "Tetraciklinek + tej (Ca²⁺), antacid (Al³⁺/Mg²⁺), vas: oldhatatlan kelátot képeznek → NEM SZÍVÓDIK FEL!",
      "Makrolidok (erythromycin, clarithromycin) → CYP-GÁTLÁS: veszélyesen emelik a WARFARIN, THEOPHYLLIN, CARBAMAZEPIN, DIGOXIN és STATIN szintjét!",
      "Aminoglikozidok + furosemid: súlyos ototoxicitás; izomrelaxánsokkal fokozott bénulás."
    ],
    brandNames: [
      { generic: "Azithromycin / Clarithromycin", names: "Sumamed, Klacid, Klacid Uno" },
      { generic: "Erythromycin / Clindamycin", names: "Eryc, Meromycin, Dalacin C, Klimicin" },
      { generic: "Doxycyclin / Oxytetracyclin", names: "Doxycyclin, Doxyhexal, Vibramycin, Tetran" },
      { generic: "Gentamicin / Amikacin / Chloramphenicol", names: "Gentamicin, Amikin, Brulamycin, Chlorocid" }
    ],
    mnemonic: "„30-as = AT” (Aminoglikozid, Tetraciklin); „50-es = MC” (Makrolid, Chloramphenicol). Doxy = „8 év alatt és Tejjel TILOS + Napfénytől óvd!”"
  },
  {
    id: "nukleinsav-gatlok-ab",
    number: "39",
    categoryId: "antiinfective",
    chapter: "37. fejezet",
    title: "Nukleinsav-gátló antibakteriális szerek",
    badges: ["Kinolonok (-floxacin) · Szulfonamidok · Metronidazol", "DNS- & Folát-gátlók"],
    indications: [
      "Fluorokinolonok (ciprofloxacin, levofloxacin, norfloxacin): húgyúti, GI (Salmonella, Campylobacter), Pseudomonas-fertőzések",
      "Co-trimoxazol (sulfamethoxazol + trimetoprim): Pneumocystis pneumonia (AIDS), húgyúti/légúti fertőzések",
      "Metronidazol (5-nitroimidazol): ANAEROB baktériumok (Bacteroides), H. pylori, Trichomonas, Giardia, Amoeba"
    ],
    mechanism: {
      svg: "bacteria",
      text: "Kinolonok: gátolják a bakteriális DNS-girázt (DNS nem tud felcsavarodni → sejthalál). Szulfonamidok + trimetoprim: két egymást követő lépésben (szinergista!) blokkolják a bakteriális folsavszintézist. Metronidazol: anaerobokban redukálódva DNS-károsító gyököket képez.",
      simple: "A kinolon összegubancolja a baktérium DNS-ét, a co-trimoxazol elvágja a folsav-utánpótlást, a metronidazol pedig oxigénmentes környezetben „robban”."
    },
    sideEffects: [
      { icon: "brain", text: "Kinolonok: szédülés, fejfájás, ritkán GÖRCSÖK (GABA-antagonista!), ínkárosodás" },
      { icon: "shield", text: "Szulfonamidok: allergiás bőrkiütés, Stevens-Johnson-szindróma, vérképzési zavarok!" },
      { icon: "droplet", text: "Szulfonamidok: crystalluria (vesekő), haemolysis G6PD-hiányban" },
      { icon: "pill", text: "Metronidazol: fémes szájíz, hányinger, GI-panaszok" }
    ],
    watchBefore: [
      "Metronidazol szedése alatt és utána 48 óráig ALKOHOL FOGYASZTÁSA SZIGORÚAN TILOS (diszulfirám-hatás)!",
      "Kinolonok gyermekeknek, terheseknek és epilepsziásoknak (görcsküszöb ↓) általában kerülendők",
      "Szulfonamidok mellé bőséges folyadékbevitel szükséges a crystalluria megelőzésére"
    ],
    watchAfter: [
      "Ciprofloxacint/norfloxacint tejtől, vastól, kalciumtól, antacidtól 2–4 óra eltéréssel vedd be!",
      "Norfloxacin főként a vizeletben koncentrálódik → egyszerű húgyúti fertőzésre jó, szisztémásan nem",
      "Szulfonamid-kezelés alatt jelentkező hólyagos bőrkiütés/láz = azonnali leállítás!"
    ],
    criticalBanner: "Metronidazol + ALKOHOL = heves hányás, kipirulás, rosszullét! Kinolonok + antacid/vas/tej = gátolt felszívódás!",
    interactions: [
      "Metronidazol + alkohol (diszulfirám-szerű reakció) és + WARFARIN (gátolja a lebomlását → vérzésveszély!).",
      "Ciprofloxacin gátolja a CYP1A2-t → emeli a THEOPHYLLIN szintjét (görcsveszély!).",
      "Kinolonok + Ca²⁺, Mg²⁺, Al³⁺, Fe²⁺ (tej, antacid, vas): komplexképzés → hatástalanná válhatnak!"
    ],
    brandNames: [
      { generic: "Ciprofloxacin / Levofloxacin", names: "Ciprobay, Tavanic" },
      { generic: "Norfloxacin / Ofloxacin", names: "Nolicin, Tarivid, Zanocin" },
      { generic: "Co-trimoxazol", names: "Sumetrolim, Cotrimel, Potesept" },
      { generic: "Metronidazol / Ezüst-szulfadiazin", names: "Klion, Supplin, Dermazin krém" }
    ],
    mnemonic: "„Klion (Metronidazol) = Két dologra jó (Anaerob + Protozoon), de Korty alkohol is tilos!” „-floxacin = Felszívódását a fémionok (vas, Ca, Mg) blokkolják!”"
  },
  {
    id: "gomba-virus-parazita",
    number: "40",
    categoryId: "antiinfective",
    chapter: "40., 41., 42. fejezet",
    title: "Gomba-, Vírus- & Parazitaellenes szerek",
    badges: ["Azolok · Polién · Acyclovir · Féregűzők", "Antimikotikum · Antivirális · Antiparazita"],
    indications: [
      "Gombás fertőzések: helyi Candida/bőrgomba (clotrimazol, nystatin, terbinafin); szisztémás (fluconazol, itraconazol, iv. amphotericin B)",
      "Herpes simplex (HSV) és övsömör (VZV): acyclovir, valaciclovir; CMV: ganciclovir; HIV: zidovudin + ritonavir",
      "Bélférgek: mebendazol (orsó-, végbél-, ostor-, horogféreg), praziquantel (galandféreg, métely)",
      "Malária és protozoonok: chloroquin, mefloquin, primaquin; Giardia/Trichomonas: metronidazol"
    ],
    mechanism: {
      svg: "bacteria",
      text: "Azolok (-conazol): gátolják a gomba ergoszterol-szintézisét. Polién (amphotericin B, nystatin): pórusokat fúr az ergoszterol-membránba. Acyclovir: csak a vírus timidin-kináza aktiválja → szelektív DNS-polimeráz gátlás. Mebendazol: a féreg β-tubulinját bénítja.",
      simple: "A gombaellenesek a gomba egyedi membránját (ergoszterol) támadják; az acyclovir pedig egy „trójai faló”, amit csak a herpeszvírus élesít be."
    },
    sideEffects: [
      { icon: "droplet", text: "Amphotericin B: láz, borzongás, súlyos VESEKÁROSODÁS (liposzómás kíméletesebb)" },
      { icon: "alert", text: "Ketoconazol (orális): hepatonecrosis, mellékvese-szuppresszió (ezért háttérbe szorult)" },
      { icon: "pill", text: "Zidovudin / ganciclovir: csontvelő-szuppresszió (anaemia, neutropenia)" },
      { icon: "eye", text: "Chloroquin tartós nagy dózis: irreverzibilis retinakárosodás; Primaquin: haemolysis G6PD-hiányban!" }
    ],
    watchBefore: [
      "Acyclovir herpeszben korán (tünetek kezdetekor!) indítva a leghatásosabb; a vírust nem irtja ki végleg",
      "Primaquin (malária „alvó” májalakok ellen) előtt G6PD-enzim vizsgálat kötelező!",
      "Cérnagiliszta (Enterobius) esetén az EGÉSZ CSALÁDOT egyszerre kell kezelni mebendazollal (Vermox)!"
    ],
    watchAfter: [
      "Fluconazol nem hepatotoxikus és nem gátolja a szteroidszintézist (Aspergillusra azonban nem hat → itraconazol!)",
      "Helyi gombaellenes krémeket a tünetek elmúlása után még 1–2 hétig folytatni kell",
      "Szisztémás acyclovir mellett bőséges folyadékbevitel (vesekristályosodás ellen)"
    ],
    criticalBanner: "Azol gombaellenesek (ketoconazol, itraconazol, fluconazol) és a ritonavir ERŐS CYP450-gátlók → súlyos gyógyszerinterakciók!",
    interactions: [
      "Azolok + warfarin, statinok, terfenadin, cyclosporin, phenytoin: drámai vérszint-emelkedés és toxicitás!",
      "Itraconazol / ketoconazol felszívódásához savas gyomor kell → PPI/antacid rontja a hatásukat!",
      "Flucytosin + amphotericin B: szinergista kombináció cryptococcalis meningitisben."
    ],
    brandNames: [
      { generic: "Fluconazol / Itraconazol / Clotrimazol", names: "Diflucan, Mycosyst, Orungal, Canesten, Lamisil" },
      { generic: "Amphotericin B / Nystatin", names: "Ambisome, Fungizon, Nystatin" },
      { generic: "Acyclovir / Valaciclovir", names: "Zovirax, Telviran, Virolex, Valtrex" },
      { generic: "Mebendazol / Chloroquin / Mefloquin", names: "Vermox, Decaris, Delagil, Lariam" }
    ],
    mnemonic: "„Acyclovir = Csak a herpesz élesíti be!” „Fluconazol = Felületi + Szisztémás (Aspergillus kivétel!).” „Vermox = Végbélgilisztára az egész családnak!”"
  },
  {
    id: "daganatellenes-immunszuppressziv",
    number: "41",
    categoryId: "onco_tox",
    chapter: "43. fejezet",
    title: "Daganatellenes & Immunszuppresszív szerek",
    badges: ["Citosztatikumok · Hormonterápia", "Transzplantáció · Onkológia"],
    indications: [
      "Leukémiák, lymphomák, szolid tumorok (kombinációs kemoterápia – pl. MOPP)",
      "Hormonfüggő daganatok: emlőrák (tamoxifen, anastrozol), prosztatarák (GnRH-analógok, flutamid)",
      "Szervtranszplantáció kilökődésgátlás és autoimmun betegségek (cyclosporin, azathioprin, methotrexat)"
    ],
    mechanism: {
      svg: "shield",
      text: "Alkilezők (cyclophosphamid, cisplatin): DNS keresztkötések. Antimetabolitok (methotrexat: DHFR-gátló; 5-FU: timidilát-szintetáz gátló): DNS-szintézis blokk. Antraciklinek (doxorubicin): DNS-interkaláció. Vinca-alkaloidok (vincristin): mitotikus orsó blokk. Cyclosporin: szelektív T-sejt gátlás (nem myelotoxikus!).",
      simple: "A gyorsan osztódó tumorsejtek DNS-ét és osztódását állítják le – sajnos a gyorsan osztódó egészséges szövetek (csontvelő, haj, nyálkahártya) is sérülnek."
    },
    sideEffects: [
      { icon: "alert", text: "Csontvelő-szuppresszió (leukopenia → fertőzés, thrombocytopenia, anaemia) – KIVÉTEL: vincristin, bleomycin!" },
      { icon: "pill", text: "Súlyos hányinger/hányás (cisplatin!), szájnyálkahártya-fekély, hajhullás (alopecia)" },
      { icon: "heart", text: "Specifikus toxicitások: Doxorubicin → KARDIO; Cyclophosphamid → vérzéses hólyaggyulladás (akrolein); Vincristin → NEURO; Bleomycin → TÜDŐ!" },
      { icon: "droplet", text: "Cyclosporin & Cisplatin: súlyos NEPHROTOXICITÁS!" }
    ],
    watchBefore: [
      "Minden citosztatikum erősen TERATOGÉN és sterilitást okozhat!",
      "Intermittáló kombinációk hatásosabbak, hogy a csontvelő regenerálódni tudjon a ciklusok között",
      "Cisplatin mellé erős antiemetikum-kombináció (ondansetron + dexamethason) kötelező!"
    ],
    watchAfter: [
      "Cyclophosphamid okozta haemorrhagiás cystitis kivédése: iv. MESNA + bőséges hidrálás!",
      "Methotrexat (autoimmun kis dózisban!): HETENTE EGYSZER szedendő – napi téves szedés HALÁLOS!",
      "Láz kemoterápia alatt (febrilis neutropenia) = azonnali sürgősségi ellátás!"
    ],
    criticalBanner: "Autoimmun betegségekben (pl. RA) a METHOTREXAT HETI 1× szedendő (soha nem naponta!)! Cyclophosphamid védelme: MESNA!",
    interactions: [
      "Allopurinol gátolja az azathioprin / 6-mercaptopurin lebomlását → életveszélyes csontvelő-károsodás!",
      "NSAID-ok, trimetoprim és penicillinek csökkentik a methotrexat kiürülését → súlyos toxicitás!",
      "Cyclosporin + CYP-gátlók (makrolidok, azolok, grépfrút) vagy nephrotoxikus szerek: veseelégtelenség!"
    ],
    brandNames: [
      { generic: "Cyclophosphamid / Cisplatin", names: "Endoxan, Cytoxan, Cisplatin, Paraplatin" },
      { generic: "Methotrexat / 5-FU", names: "Trexan, Methotrexat-Ebewe, Efudix" },
      { generic: "Doxorubicin / Vincristin / Paclitaxel", names: "Adriblastina, Caelyx, Vincristin, Taxol" },
      { generic: "Tamoxifen / Cyclosporin / Azathioprin", names: "Zitazonium, Sandimmun Neoral, Imuran" }
    ],
    mnemonic: "„Doxo = Szív, Bleo = Tüdő, Cisplatin/Cyclosporin = Vese, Cyclo = Hólyag (MESNA!), Vincristin = Ideg (és NEM csontvelő!).”"
  },
  {
    id: "mergezesek-antidotumok",
    number: "42",
    categoryId: "onco_tox",
    chapter: "44., 45. fejezet",
    title: "Mérgezések & Specifikus Antidotumok",
    badges: ["Sürgősségi toxikológia", "Életmentő ellenszerek tára"],
    indications: [
      "Gyógyszermérgezés felszívódásának gátlása: aktív szén (50 g; 10 g szén ≈ 1 g gyógyszer)",
      "Specifikus életmentő antidotumok azonnali alkalmazása",
      "Kiürülés fokozása: ismételt aktív szén (theophyllin, digoxin, carbamazepin), hemodialízis (lítium, metanol, szalicilát)",
      "Szalicilát-mérgezés: vizelet lúgosítása (NaHCO₃)"
    ],
    mechanism: {
      svg: "shield",
      text: "Az aktív szén hatalmas felületével (1000 m²/g) megköti a gyógyszereket a bélben. Specifikus antidotumok: receptor-antagonizmus (naloxon, flumazenil), glutation-pótlás (acetil-cisztein), kelátképzés (desferrioxamin), enzim-regenerálás (pralidoxim), kompetitív enzimvédelem (etanol metanolnál).",
      simple: "Három szabály: 1) Stabilizáld a beteget (légzés, keringés), 2) Kösd meg a mérget (aktív szén), 3) Add be a kulcs-antidotumot!"
    },
    sideEffects: [
      { icon: "alert", text: "Acetil-cisztein iv.: ~15%-ban anaphylactoid reakció" },
      { icon: "zap", text: "Naloxon függőknél: hirtelen, heves akut elvonási tünetek!" },
      { icon: "wind", text: "Aktív szén aspirációja súlyos tüdőkárosodást okoz (légút-védelem!)" },
      { icon: "brain", text: "Flumazenil TCA-val kevert mérgezésben GÖRCSROHAMOT provokálhat!" }
    ],
    watchBefore: [
      "Aktív szén NEM köti meg: VAS, LÍTIUM, alkoholok, korrozív savak/lúgok!",
      "Korrozív szerek és petróleum esetén gyomormosás és hánytatás SZIGORÚAN TILOS!",
      "Paracetamol plazmaszintet bevétel után min. 4 órával szabad értékelni (nomogram!)"
    ],
    watchAfter: [
      "PARACETAMOL → iv. Acetil-cisztein (8 órán belül) / orális Methionin",
      "OPIOIDOK → iv. Naloxon | BENZODIAZEPINEK → iv. Flumazenil",
      "VAS → Desferrioxamin | SZERVES FOSZFÁT → Atropin + Pralidoxim | METANOL → Etanol",
      "HEPARIN → Protamin | WARFARIN → K-vitamin (Konakion) / plazma | CO → 100% / hyperbarikus O₂"
    ],
    criticalBanner: "Top 3 halálos gyógyszer-önmérgezés: Paracetamol, Co-proxamol és Triciklikus antidepresszánsok (QRS-megnyúlás = vészjel!).",
    interactions: [
      "Az aktív szén az orális antidotumokat (pl. orális methionin) is megköti → orális antidotum előtt ne maradjon szén a gyomorban!",
      "Alkohol vagy enziminduktorok szedése felére csökkenti a paracetamol-mérgezés biztonsági küszöbét („100-as vonal”)!",
      "Szalicilát (aspirin) lassítja a gyomorürülést → gyomormosás akár 24 órán belül is hasznos lehet."
    ],
    brandNames: [
      { generic: "Aktív szén / Acetil-cisztein", names: "Carbo activatus, ACC / Fluimucil (kórházi iv.)" },
      { generic: "Opioid / BDZ antidotum", names: "Naloxon inj., Anexate (flumazenil)" },
      { generic: "Vas / K-vitamin / Heparin antidotum", names: "Desferal, Konakion MM, Protamin" },
      { generic: "Szerves foszfát / Digoxin", names: "Atropin + Pralidoxim, Digoxin-Fab" }
    ],
    mnemonic: "„Para-NAC, Opi-Nalo, Benzo-Fluma, Vas-Desfer, Hepa-Prota, Warfa-K, Foszfát-Atro+Prali, Meta-Eta!”"
  }
];

window.PHARMA_CARDS = [...window.PHARMA_CARDS_PART1, ...window.PHARMA_CARDS_PART2];
