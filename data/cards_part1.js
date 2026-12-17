// Kártyák 1–21 (Szív és keringés, Vér és anyagcsere, Vegetatív/Szem/Légzőrendszer, Gyomor-bél)
// Forrás: M. J. Neal – Rövid farmakológia (3. átdolgozott magyar kiadás + Függelék)

window.PHARMA_CATEGORIES = [
  { id: "cardio", name: "Szív és keringés", short: "Szív & Keringés", color: "#d94854", bg: "#fff1f2" },
  { id: "blood", name: "Vér és anyagcsere", short: "Vér & Lipidek", color: "#c2410c", bg: "#fff7ed" },
  { id: "autonomic", name: "Vegetatív, szem és légutak", short: "Légutak & Szem", color: "#0284c7", bg: "#f0f9ff" },
  { id: "gi", name: "Gyomor- és bélrendszer", short: "Gyomor-bél", color: "#d97706", bg: "#fffbeb" },
  { id: "cns", name: "Központi idegrendszer", short: "Idegrendszer", color: "#6366f1", bg: "#eef2ff" },
  { id: "pain_hormone", name: "Fájdalom, gyulladás, hormonok", short: "Fájdalom & Hormon", color: "#be185d", bg: "#fdf2f8" },
  { id: "antiinfective", name: "Fertőzésellenes szerek", short: "Antibiotikumok", color: "#0d9488", bg: "#f0fdfa" },
  { id: "onco_tox", name: "Onkológia és toxikológia", short: "Onko & Antidotum", color: "#475569", bg: "#f1f5f9" }
];

window.PHARMA_CARDS_PART1 = [
  {
    id: "beta-blokkolok",
    number: "01",
    categoryId: "cardio",
    chapter: "9., 15., 16., 17. fejezet",
    title: "Béta-blokkolók (pl. Bizoprolol)",
    badges: ["Szelektív β₁ / nem szelektív β-blokkoló", "végződés: -olol"],
    indications: [
      "Magas vérnyomás (hypertonia)",
      "Koszorúér-betegség (angina pectoris profilaxis)",
      "Stressz indukálta arrhythmiák, tachycardiák",
      "Glaucoma (helyileg, pl. timolol), hyperthyreosis tünetei"
    ],
    mechanism: {
      svg: "heart",
      text: "A szív β₁-adrenoceptorainak kompetitív gátlásával csökkentik a szívfrekvenciát, a kontraktilitást és a szívizom oxigénigényét; tartósan csökkentik a perifériás ellenállást.",
      simple: "A dugók elzárják a szív β₁-zárait: az adrenalin-inger visszapattan, a szív nyugodtabban és lassabban ver."
    },
    sideEffects: [
      { icon: "heart", text: "Bradycardia, hipotónia, AV-blokk" },
      { icon: "wind", text: "Bronchospasmus (asztmásoknál!)" },
      { icon: "snowflake", text: "Hideg végtagok, fáradékonyság" },
      { icon: "moon", text: "Lipofil szereknél rémálmok, alvászavar" }
    ],
    watchBefore: [
      "Bradycardia, hipotónia, AV-blokk: ellenjavallt",
      "Asthma bronchiale, akut szívelégtelenség: kerülendő",
      "Cukorbetegség: elfedheti a hipoglikémia tüneteit (remegés, tachycardia)"
    ],
    watchAfter: [
      "Pulzus és vérnyomás rendszeres ellenőrzése",
      "Hirtelen abbahagyni tilos (rebound angina/tachycardia)",
      "Hideg végtag, szédülés vagy légszomj esetén jelzés"
    ],
    criticalBanner: "Hirtelen abbahagyni tilos! Asztmában még a β₁-szelektív szerek is bronchospasmust válthatnak ki.",
    interactions: [
      "Verapamillal együtt TILOS: összeadódó negatív inotrop hatás, súlyos bradycardia és AV-blokk!",
      "Inzulinnal / szulfonilureákkal: a β₂-blokád késlelteti a glikogenolízist és elfedi a hipoglikémia figyelmeztető jeleit.",
      "β₂-agonisták (pl. salbutamol) hörgőtágító hatását felfüggesztik."
    ],
    brandNames: [
      { generic: "Bizoprolol", names: "Concor" },
      { generic: "Metoprolol", names: "Betaloc, Betaloc Zok, Metohexal" },
      { generic: "Atenolol", names: "Tenormin, Atenobene" },
      { generic: "Propranolol", names: "Inderal, Stobetin" },
      { generic: "Carvedilol / Betaxolol", names: "Dilatrend, Lokren" }
    ],
    mnemonic: "„-olol”: a β₁-zárat dugó fogja, a szív lassabban ver. 1 szív → β₁, 2 tüdő → β₂ (asztmában tilos!)."
  },
  {
    id: "ace-es-arb",
    number: "02",
    categoryId: "cardio",
    chapter: "15., 18. fejezet",
    title: "ACE-gátlók és ARB-k",
    badges: ["Renin-angiotenzin rendszer gátlók", "végződés: -pril / -sartan"],
    indications: [
      "Hypertonia (első vonalbeli szerek)",
      "Pangásos szívelégtelenség (túlélést javítják!)",
      "Myocardialis infarctus utáni szívvédelem",
      "ARB: ACE-gátló okozta száraz köhögés esetén"
    ],
    mechanism: {
      svg: "vessel",
      text: "Az ACE-gátlók blokkolják az angiotenzin I → II átalakulást és a bradikinin lebontását; az ARB-k közvetlenül az AT₁-receptorokat gátolják. Csökken a vazokonstrikció és az aldoszteronszekréció.",
      simple: "Leállítják az erek összehúzását parancsoló angiotenzin II-t – az artériák és vénák ellazulnak, a szív tehermentesül."
    },
    sideEffects: [
      { icon: "wind", text: "Száraz, ingerlő köhögés (csak ACE-gátló!)" },
      { icon: "alert", text: "Angiooedema (ritka, de életveszélyes!)" },
      { icon: "zap", text: "Hyperkalaemia (csökkent aldoszteron)" },
      { icon: "droplet", text: "Első dózis hipotónia, vesefunkció-romlás" }
    ],
    watchBefore: [
      "Kétoldali veseartéria-szűkület: veseelégtelenséget okoz!",
      "Terhességben szigorúan ellenjavallt (magzatkárosító)",
      "Kiindulási szérum K⁺ és kreatinin ellenőrzése"
    ],
    watchAfter: [
      "Első adag gyakran este (első dózis vérnyomásesés miatt)",
      "Ajak-, nyelv- vagy gégeduzzanatnál azonnali sürgősségi ellátás",
      "Tartós száraz köhögés esetén váltás ARB-re (-sartan)"
    ],
    criticalBanner: "Kétoldali veseartéria-szűkületben és terhességben TILOS! Az ACE-gátlók bradikinin-emelkedése okozza a száraz köhögést.",
    interactions: [
      "Kálium-megtakarító diuretikumok (spironolakton, amilorid) és K⁺-pótlás: súlyos HYPERKALAEMIA!",
      "Diuretikum-előkezelésnél az első ACE-gátló dózis drámai vérnyomásesést okozhat.",
      "NSAID-ok gyengítik a vérnyomáscsökkentő hatást és fokozzák a vesekárosodás veszélyét."
    ],
    brandNames: [
      { generic: "Enalapril", names: "Ednyt, Enap, Renitec, Co-Renitec" },
      { generic: "Captopril", names: "Tensiomin, Capin" },
      { generic: "Ramipril / Perindopril", names: "Tritace, Coverex" },
      { generic: "Lisinopril / Cilazapril", names: "Lisopress, Prinivil, Inhibace" },
      { generic: "Losartan / Valsartan", names: "Cozaar, Diovan, Varexan" }
    ],
    mnemonic: "„-pril” = köhöghet (bradikinin ↑), „-sartan” = csendes, mert nem nyúl a bradikininhez. Mindkettő K⁺-ot tart vissza!"
  },
  {
    id: "kalcium-antagonistak",
    number: "03",
    categoryId: "cardio",
    chapter: "15., 16., 17. fejezet",
    title: "Kalcium-csatorna blokkolók",
    badges: ["Dihidropiridinek (-dipin) & Szívhatásúak", "L-típusú Ca²⁺-gátlók"],
    indications: [
      "Hypertonia (főként amlodipin, nifedipin, felodipin)",
      "Stabil angina pectoris és coronariaspasmus",
      "Supraventricularis tachyarrhythmiák (verapamil, diltiazem)"
    ],
    mechanism: {
      svg: "vessel",
      text: "Az L-típusú feszültségfüggő Ca²⁺-csatornák blokkolásával csökkentik a Ca²⁺-beáramlást. A dihidropiridinek főként az arteriolákat tágítják; a verapamil és diltiazem a szív SA/AV-csomóját is lassítja.",
      simple: "Elzárják a kalciumcsapot az érfal simaizmainál – az erek elernyednek, csökken az utóterhelés."
    },
    sideEffects: [
      { icon: "droplet", text: "Bokaoedema (értágulat miatt, nem vese!)" },
      { icon: "flame", text: "Kipirulás (flush), fejfájás, szédülés" },
      { icon: "heart", text: "Reflex tachycardia (rövid nifedipin) / Bradycardia (verapamil)" },
      { icon: "pill", text: "Székrekedés (főleg verapamilnál!)" }
    ],
    watchBefore: [
      "Verapamil: szívelégtelenségben, AV-blokkban ellenjavallt!",
      "Rövid hatású nifedipin kerülendő akut vérnyomáskiugrásban",
      "Súlyos aortaszűkületben és hipotóniában óvatosság"
    ],
    watchAfter: [
      "Bokaduzzanat ellenőrzése (diuretikumra rosszul reagál)",
      "Verapamilnál és diltiazemnél pulzusszám figyelése",
      "Tartós hatású, napi 1× szedhető (pl. amlodipin) előnyösebb"
    ],
    criticalBanner: "A verapamilt szívelégtelenségben, AV-blokkban és β-blokkolóval kombinálva TILOS alkalmazni!",
    interactions: [
      "Verapamil + β-blokkoló vagy chinidin: súlyos bradycardia, AV-blokk, szívelégtelenség (kumulatív negatív inotrop hatás).",
      "Verapamil növeli a digoxin vérszintjét.",
      "CYP3A4-gátlók (pl. makrolidok, grépfrútlé) emelik a dihidropiridinek szintjét → túlzott vérnyomásesés."
    ],
    brandNames: [
      { generic: "Amlodipin", names: "Normodipine, Norvasc" },
      { generic: "Nifedipin", names: "Cordaflex, Adalat Gits, Corinfar" },
      { generic: "Felodipin / Nitrendipin", names: "Plendil, Baypress, Unipress" },
      { generic: "Verapamil", names: "Isoptin, Chinopamil R" },
      { generic: "Diltiazem", names: "Dilzem, Dilrene, Blocalcin" }
    ],
    mnemonic: "„-dipin” = Duzzadt boka és Dilatált erek; Verapamil = Visszafogja a szívet (és a bélmozgást is → székrekedés)."
  },
  {
    id: "diuretikumok",
    number: "04",
    categoryId: "cardio",
    chapter: "14., 15., 18. fejezet",
    title: "Diuretikumok (Vizelethajtók)",
    badges: ["Kacs- · Tiazid · K⁺-megtakarító · CA-gátló", "Vese tubulus támadáspont"],
    indications: [
      "Pangásos szívelégtelenség, tüdőoedema (kacsdiuretikumok)",
      "Hypertonia (tiazidok, indapamid – stroke-kockázatot csökkentik)",
      "Májcirrhosis ascites, Conn-szindróma (spironolakton)",
      "Glaucoma és hegyi betegség (acetazolamid)"
    ],
    mechanism: {
      svg: "kidney",
      text: "Kacsdiuretikumok: Henle-kacs Na⁺/K⁺/2Cl⁻ gátlás (legerősebb). Tiazidok: distalis tubulus Na⁺/Cl⁻ szimporter gátlás. K⁺-megtakarítók: aldoszteron-antagonista (spironolakton) vagy Na⁺-csatorna blokkoló (amilorid).",
      simple: "Megakadályozzák a só visszaszívását a vesében – a só viszi magával a vizet, csökken a keringő vértérfogat."
    },
    sideEffects: [
      { icon: "zap", text: "Hypokalaemia (kacs, tiazid) vs. Hyperkalaemia (spiro/amilorid)" },
      { icon: "flame", text: "Hyperurikaemia → köszvényes roham" },
      { icon: "droplet", text: "Glükóztolerancia romlása, lipidemelkedés, kiszáradás" },
      { icon: "ear", text: "Ototoxicitás (nagy dózisú iv. furosemid → süketség)" }
    ],
    watchBefore: [
      "Kiindulási ionok (Na⁺, K⁺), vesefunkció, húgysav és vércukor",
      "Beszűkült vesefunkciónál a tiazidok hatástalanok → kacsdiuretikum kell",
      "Köszvényes vagy nem inzulinfüggő diabéteszes betegnél tiazid óvatosan"
    ],
    watchAfter: [
      "Reggeli bevétel javasolt (éjszakai vizelési inger elkerülése)",
      "Kacs/tiazid mellett K⁺-pótlás vagy K⁺-megtakarító kombináció",
      "Furosemid + metolazon kombinációnál szoros elektrolit-kontroll"
    ],
    criticalBanner: "A hypokalaemia életveszélyes digoxin-toxicitást és arrhythmiát provokál! A káliumszint kulcsfontosságú.",
    interactions: [
      "Digoxin + kacs/tiazid diuretikum: a hypokalaemia veszélyesen fokozza a digoxin toxicitását!",
      "Tiazid/kacs + Lítium: kompenzatórikus proximális reabszorpció → súlyos LÍTIUM-TOXICITÁS!",
      "K⁺-megtakarítók + ACE-gátló vagy K⁺-pótlás: veszélyes hyperkalaemia.",
      "Furosemid + aminoglikozidok: fokozott ototoxicitás."
    ],
    brandNames: [
      { generic: "Furosemid / Etakrinsav", names: "Furosemid, Furon, Uregyt" },
      { generic: "Hydrochlorothiazid", names: "Hypothiazid" },
      { generic: "Indapamid / Clopamid", names: "Pretanix, Brinaldix" },
      { generic: "Spironolakton", names: "Verospiron, Spiron, Aldactone" },
      { generic: "HCT + Amilorid", names: "Amilorid comp., Amilozid-B" }
    ],
    mnemonic: "„A Kacs Kiüt” (legerősebb, K⁺-t és a fület is károsíthatja); Tiazid = „Többlet cukor, húgysav, zsír, kevés K⁺”; Spironolakton = K⁺-ot spórol!"
  },
  {
    id: "szerves-nitratok",
    number: "05",
    categoryId: "cardio",
    chapter: "16. fejezet",
    title: "Szerves nitrátok",
    badges: ["Angina elleni értágítók", "NO-donorok · cGMP ↑"],
    indications: [
      "Akut anginás roham gyors megszüntetése és megelőzése (sublingualis GTN)",
      "Krónikus stabil angina profilaxisa (ISMN, ISDN)",
      "Instabil angina és akut bal kamrai elégtelenség (iv. infúzió)"
    ],
    mechanism: {
      svg: "vessel",
      text: "Szöveti tiolok segítségével nitrogén-monoxidot (NO) szabadítanak fel → aktiválják a guanilát-ciklázt → cGMP ↑ → a miozin könnyűlánc defoszforilálódik → főként vénás értágulat → csökken az előterhelés és a szív O₂-igénye.",
      simple: "Kitágítják a vénákat, így kevesebb vér zúdul vissza a fáradt szívbe – azonnal enyhül a mellkasi szorítás."
    },
    sideEffects: [
      { icon: "brain", text: "Lüktető fejfájás (gyakran dózislimitáló)" },
      { icon: "alert", text: "Orthostaticus hipotónia, szédülés, ájulás" },
      { icon: "heart", text: "Reflex tachycardia" },
      { icon: "droplet", text: "Tartós nagy dózisnál methaemoglobinaemia" }
    ],
    watchBefore: [
      "Súlyos hipotónia, sokk, megnövekedett koponyaűri nyomás: tilos",
      "Kérdezz rá PDE-5 gátló (sildenafil / Viagra) szedésére!",
      "Sublingualis GTN-t ülve/fekve alkalmazza a beteg az ájulás miatt"
    ],
    watchAfter: [
      "Tolerancia elkerülésére napi 8–12 órás NITRÁTMENTES szünet kell (pl. 8 és 13 órakor adva, éjszaka tapasz le)!",
      "GTN tabletta fényre és levegőre érzékeny – szorosan zárva tartandó",
      "Reflex tachycardia β-blokkolóval kivédhető"
    ],
    criticalBanner: "Sildenafillal (Viagra) együtt TILOS: halálos vérnyomásesés! Krónikus kezelésnél kötelező az éjszakai nitrátmentes szünet.",
    interactions: [
      "Sildenafil (és PDE-5 gátlók): a cGMP felhalmozódása miatt életveszélyes hipotónia – szigorúan kontraindikált!",
      "Alkohol és egyéb vérnyomáscsökkentők fokozzák az orthostaticus ájulás veszélyét.",
      "Az ISMN (mononitrát) elkerüli az ISDN kiszámíthatatlan first-pass metabolizmusát."
    ],
    brandNames: [
      { generic: "Nitroglicerin (GTN)", names: "Nitromint spray/tabl./tapasz, Nitrolingual, Nitroderm TTS" },
      { generic: "Izoszorbid-mononitrát", names: "Olicard, Cardisorb, Mono Mack, Isospan, Sorbimon" },
      { generic: "Izoszorbid-dinitrát", names: "Iso Mack, Cardonit, Nitrosorbon" },
      { generic: "Molsidomin (NO-donor)", names: "Corvaton, Molsihexal" }
    ],
    mnemonic: "NO = „Nincs Oxigénhiány” (vénatágítás). Éjszaka szünet kell, különben a „tiol-raktár kifogy” → tolerancia!"
  },
  {
    id: "antiarrhythmias-szerek",
    number: "06",
    categoryId: "cardio",
    chapter: "17. fejezet",
    title: "Antiarrhythmiás gyógyszerek",
    badges: ["Vaughan-Williams I–IV. osztály", "Szívritmus-szabályozók"],
    indications: [
      "Supraventricularis tachycardia (iv. adenozin, verapamil, digoxin)",
      "Pitvarfibrilláció és súlyos kamrai arrhythmiák (amiodaron, sotalol, propafenon)",
      "Infarctus utáni kamrai arrhythmiák (iv. lidocain)",
      "Sinus bradycardia akut MI után (iv. atropin)"
    ],
    mechanism: {
      svg: "heart",
      text: "I. oszt. (chinidin, lidocain, propafenon): Na⁺-csatorna blokk (0. fázis). II. oszt.: β-blokkolók. III. oszt. (amiodaron, sotalol): K⁺-csatorna blokk → refrakter periódus nyújtása (3. fázis). IV. oszt. (verapamil): AV-csomó Ca²⁺-blokk. Adenozin: A₁-receptor → AV-hiperpolarizáció.",
      simple: "Lenyugtatják a kórosan tüzelő elektromos gócokat és elvágják a körbefutó (re-entry) szívritmuszavar-hurkokat."
    },
    sideEffects: [
      { icon: "sun", text: "Amiodaron: fényérzékenység, pajzsmirigy-zavar, tüdőfibrózis" },
      { icon: "heart", text: "Proarrhythmiás hatás (új ritmuszavar, QT-megnyúlás!)" },
      { icon: "wind", text: "Adenozin: rövid (8–10 mp) nehézlégzés, kipirulás" },
      { icon: "eye", text: "Chinidin / disopyramid: antikolinerg hatás, szívelégtelenség" }
    ],
    watchBefore: [
      "Szinte minden antiarrhythmiás szer maga is okozhat halálos arrhythmiát!",
      "Amiodaron előtt: pajzsmirigy (TSH), májfunkció, mellkas-röntgen",
      "Kamrai tachycardiában iv. verapamil TILOS (végzetes lehet)!"
    ],
    watchAfter: [
      "Amiodaron mellett erős fényvédelem (fotoszenzitivitás) és rendszeres TSH-kontroll",
      "EKG-kontroll (QTc, QRS szélesség), szérum K⁺/Mg²⁺ normalizálása",
      "Lidocain magas szintnél álmosságot, nyugtalanságot, görcsöt okozhat"
    ],
    criticalBanner: "Amiodaron = 4 klasszikus szervtoxicitás: bőr (fényérzékenység), pajzsmirigy, tüdő (alveolitis), idegrendszer (neuropathia)!",
    interactions: [
      "Amiodaron erősen gátolja a májenzimeket: fokozza a warfarin és a digoxin vérszintjét (dóziscsökkentés kell!).",
      "Sotalol + más QT-nyújtó szerek (makrolidok, egyes antihisztaminok): Torsades de pointes veszély!",
      "Verapamil + β-blokkoló vagy chinidin: súlyos negatív inotrop és vezetési blokk."
    ],
    brandNames: [
      { generic: "Amiodaron (III.)", names: "Cordarone, Arycor" },
      { generic: "Propafenon (IC.)", names: "Rytmonorm, Propafenon Pharmavit" },
      { generic: "Sotalol (II.+III.)", names: "Sotalex, Sotahexal, Gilucor" },
      { generic: "Lidocain (IB.) / Chinidin (IA.)", names: "Lidocain inj., Chinidin retard" },
      { generic: "Adenozin", names: "Adenocor inj." }
    ],
    mnemonic: "I = Na⁺, II = β, III = K⁺ (Amiodaron = „Minden csatornát és szervet érint”), IV = Ca²⁺. Adenozin = 10 mp alatt „újraindítja” az AV-csomót."
  },
  {
    id: "szivglikozidok-inotrop",
    number: "07",
    categoryId: "cardio",
    chapter: "18. fejezet",
    title: "Szívglikozidok és inotrop szerek",
    badges: ["Pozitív inotrop szerek", "Szűk terápiás index!"],
    indications: [
      "Pitvarfibrillációval társuló krónikus szívelégtelenség (digoxin)",
      "Pitvarfibrillációban kamrafrekvencia lassítása (digoxin)",
      "Akut kardiogén sokk, súlyos dekompenzáció (iv. dobutamin + dopamin)",
      "Terápiarezisztens súlyos szívelégtelenség (iv. milrinon)"
    ],
    mechanism: {
      svg: "heart",
      text: "A digoxin gátolja a membrán Na⁺/K⁺-ATP-ázt → emelkedik a sejten belüli Na⁺, csökken a Ca²⁺-kilökés → nő az intracelluláris Ca²⁺ (erősebb összehúzódás). Emellett fokozza a vagustónust → lassítja az AV-vezetést.",
      simple: "A digoxin úgy ad erőt a fáradt szívnek, hogy több kalciumot tart bent, közben a vaguson át lassítja a túl szapora ritmust."
    },
    sideEffects: [
      { icon: "pill", text: "Étvágytalanság, hányinger, hányás, hasmenés (korai toxicitás!)" },
      { icon: "heart", text: "Kamrai extrasystolék, AV-blokk, kamrafibrilláció" },
      { icon: "brain", text: "Zavartság, delírium, látászavar (sárgás-zöldes látás)" },
      { icon: "zap", text: "Dobutamin/milrinon: tachycardia, arrhythmogén hatás" }
    ],
    watchBefore: [
      "Szérum káliumszint és vesefunkció (GFR) ellenőrzése kötelező!",
      "Digoxin zömmel a vesén át ürül – időseknél könnyen kumulálódik",
      "Bradycardia vagy AV-blokk esetén digoxin nem adható"
    ],
    watchAfter: [
      "Étvágytalanság, hányinger, szédülés = azonnali digoxin-szint mérés!",
      "Intoxikáció kezelése: elhagyás, K⁺-pótlás, lidocain/phenytoin, súlyos esetben Digoxin-Fab antitest",
      "Rendszeres pulzusszámolás (60/perc alatt orvosi konzultáció)"
    ],
    criticalBanner: "A digoxin és a K⁺ ugyanazért a kötőhelyért verseng! Hypokalaemia azonnal életveszélyes digoxin-mérgezést okoz.",
    interactions: [
      "Kacs- és tiazid diuretikumok: hypokalaemia révén drámaian fokozzák a digoxin-toxicitást!",
      "Verapamil, amiodaron, chinidin és erythromycin: emelik a digoxin plazmaszintjét.",
      "Antacidok és epesavkötő gyanták csökkentik a digoxin felszívódását."
    ],
    brandNames: [
      { generic: "Digoxin", names: "Digoxin tabl., csepp, inj." },
      { generic: "Digitoxin / Deslanosid", names: "Digimerck, Isolanid" },
      { generic: "Dobutamin", names: "Dobutrex, Dobutamin Hexal" },
      { generic: "Dopamin / Amrinon", names: "Dopamin Giulini, Wincoram" }
    ],
    mnemonic: "Digoxin = „Dupla hatás”: Kívülről lassít (vagus ↑), belülről erősít (Ca²⁺ ↑). Ha alacsony a K⁺, a digoxin túlműködik!"
  },
  {
    id: "antikoagulansok",
    number: "08",
    categoryId: "blood",
    chapter: "19. fejezet",
    title: "Antikoagulánsok (Véralvadásgátlók)",
    badges: ["Heparin · LMWH · K-vitamin-antagonisták", "Vénás thrombus ellen"],
    indications: [
      "Mélyvénás thrombosis (MVT) és tüdőembolia megelőzése, kezelése",
      "Posztoperatív thrombosis-profilaxis (főleg LMWH)",
      "Pitvarfibrilláció és műbillentyű – stroke megelőzése (kumarinok)"
    ],
    mechanism: {
      svg: "blood",
      text: "Heparin: 1000× gyorsítja az antitrombin III trombin- és Xa-gátlását (azonnali hatás). LMWH: szelektíven a Xa faktort gátolja. Warfarin/Acenocoumarol: gátolja a II., VII., IX., X. faktor K-vitamin-függő karboxilációját (hatás 1–3 nap múlva).",
      simple: "A heparin azonnal elkapja a trombint a vérben, a kumarinok viszont a májban állítják le a friss alvadási faktorok gyártását."
    },
    sideEffects: [
      { icon: "droplet", text: "Vérzékenység (fogíny, orr, gyomor-bél, agyvérzés)" },
      { icon: "alert", text: "Heparin indukálta thrombocytopenia (HIT), allergia" },
      { icon: "bone", text: "Tartós heparin mellett osteoporosis" },
      { icon: "baby", text: "Warfarin/Syncumar: TERATOGÉN (terhességben tilos!)" }
    ],
    watchBefore: [
      "Aktív vérzés, súlyos kezeletlen hypertonia, friss műtét/fekély",
      "Terhességben kumarin TILOS → LMWH / heparin alkalmazandó!",
      "Kumarin indításakor azonnali védelemhez 3–5 napig heparin áthidalás kell"
    ],
    watchAfter: [
      "Kumarinoknál rendszeres INR (protrombinidő) ellenőrzés!",
      "Sötét széklet, véres vizelet, spontán véraláfutás → azonnali jelzés",
      "Antidotumok: Heparin → iv. Protamin; Kumarin → K-vitamin (6–12 óra) vagy friss plazma/faktorkoncentrátum (azonnal)"
    ],
    criticalBanner: "Kumarin (Syncumar/Warfarin) rendkívül sok gyógyszerrel és K-vitamin-tartalmú étellel (spenót, káposzta) kölcsönhatásba lép!",
    interactions: [
      "CYP-gátlók (cimetidin, metronidazol, erythromycin, amiodaron, alkohol) → INR megugrik, VÉRZÉSVESZÉLY!",
      "CYP-induktorok (carbamazepin, phenobarbital, rifampicin) → hatás csökken, THROMBOSISVESZÉLY!",
      "NSAID-ok, aspirin: fokozott gyomor-bél vérzés és fehérjekötésről való leszorítás."
    ],
    brandNames: [
      { generic: "Acenocoumarol", names: "Syncumar, Syncumar Mite" },
      { generic: "Enoxaparin / Nadroparin", names: "Clexane, Fraxiparine" },
      { generic: "Dalteparin", names: "Fragmin" },
      { generic: "Heparin Na / Ca", names: "Heparin Richter, Heparibene, Sandoparin" }
    ],
    mnemonic: "Heparin = „Hamar hat” (iv./sc., antidotum: Protamin). Kumarin = „Később hat” (K-vitamin-gátló: 2-7-9-10 faktor, antidotum: Konakion / K-vitamin)."
  },
  {
    id: "trombocita-fibrinolitikumok",
    number: "09",
    categoryId: "blood",
    chapter: "19., 32. fejezet",
    title: "Trombocita-gátlók & Fibrinolitikumok",
    badges: ["Artériás thrombus ellen", "ASA · Ticlopidin · Alteplase"],
    indications: [
      "Instabil angina, akut MI (50%-kal csökkenti az infarktus kockázatát)",
      "Ischaemiás stroke és TIA másodlagos megelőzése",
      "Akut szívinfarktus korai trombolízise (infarktus után 3 órán belül!)"
    ],
    mechanism: {
      svg: "blood",
      text: "Kis dózisú ASA (75–100 mg) irreverzibilisen acetilálja a vérlemezkék COX-1 enzimét → gátolja a TXA₂-képződést a thrombocyta teljes élettartamára (nincs sejtmag!). Fibrinolitikumok: plazminogén → plazmin aktiválás → fibrinrög feloldása.",
      simple: "Az ASA megakadályozza, hogy a vérlemezkék összeragadjanak az artériákban; a fibrinolitikumok pedig „szétolvasztják” a már kész vérrögöt."
    },
    sideEffects: [
      { icon: "droplet", text: "Gyomornyálkahártya-vérzés, fekély (ASA)" },
      { icon: "alert", text: "Súlyos vérzés, agyvérzés (fibrinolitikumok)" },
      { icon: "shield", text: "Allergiás / anaphylaxiás reakció (streptokinase!)" },
      { icon: "pill", text: "Ticlopidin: neutropenia, hasmenés, bőrkiütés" }
    ],
    watchBefore: [
      "Fibrinolízisnél abszolút kizáró ok: friss vérzés, agyvérzés, műtét",
      "Streptokinase korábbi adása vagy friss Streptococcus-fertőzés után TILOS → alteplase választandó!",
      "ASA-allergiás, asztmás vagy aktív fekélyes betegnél óvatosság"
    ],
    watchAfter: [
      "Fibrinolízis minél előbb (< 3 óra): az idő fontosabb, mint a készítmény fajtája!",
      "ASA-nál bélben oldódó (enterosolvens) forma + szükség esetén PPI gyomorvédelem",
      "Vérzéses jelek (ínyvérzés, szurokszéklet) folyamatos figyelése"
    ],
    criticalBanner: "Akut infarktusban az ASA és a trombolízis hatása összegződik – a 3 órán belüli beadás életet ment!",
    interactions: [
      "ASA + antikoagulánsok (warfarin, heparin) vagy más NSAID-ok: erősen megnövekedett GI-vérzésveszély.",
      "Ibuprofen egyidejű bevétele gátolhatja az ASA COX-1 kötődését (ASA-t előbb kell bevenni!).",
      "Alteplase + heparin együtt előnyös, de növeli a vérzéses stroke kockázatát."
    ],
    brandNames: [
      { generic: "Acetil-szalicilsav (kis dózis)", names: "Aspirin Protect, Astrix, Colfarit" },
      { generic: "Ticlopidin / Tirofiban", names: "Ticlid, Ipaton, Aplatic, Aggrastat" },
      { generic: "Alteplase (tPA)", names: "Actilyse" },
      { generic: "Streptokinase / Urokinase", names: "Streptase, Kabikinase, Ukidan" }
    ],
    mnemonic: "Vénás rög = Fibrin (Antikoaguláns); Artériás rög = Vérlemezke (ASA). A vérlemezke magtalan → egy ASA egész életére kikapcsolja!"
  },
  {
    id: "lipidcsokkentok",
    number: "10",
    categoryId: "blood",
    chapter: "20. fejezet",
    title: "Lipidcsökkentők (Statinok & Fibrátok)",
    badges: ["HMG-CoA reduktáz gátlók", "végződés: -statin / -fibrat"],
    indications: [
      "Hypercholesterinaemia (LDL-csökkentés: statinok első választás)",
      "Koszorúér-betegség és cardiovascularis halálozás csökkentése",
      "Súlyos hypertriglyceridaemia, pancreatitis-megelőzés (fibrátok)",
      "Familiáris hypercholesterinaemia kombinációban (epesavkötő gyanták)"
    ],
    mechanism: {
      svg: "blood",
      text: "Statinok: gátolják a máj HMG-CoA reduktáz enzimét → csökken a koleszterinszintézis → kompenzatórikusan nő a máj LDL-receptorainak száma → LDL kiürül a vérből. Fibrátok: lipoprotein-lipáz aktiválás → triglicerid ↓ 30%, HDL ↑. Gyanták: megkötik az epesavakat a bélben.",
      simple: "A statinok lelassítják a máj koleszteringyárát, ezért a máj több „porszívó” LDL-receptort tesz ki, hogy felszippantsa a vérből a rossz koleszterint."
    },
    sideEffects: [
      { icon: "zap", text: "Myopathia, izomfájdalom, myositis (ritkán rhabdomyolysis)" },
      { icon: "pill", text: "Májenzim-emelkedés (transzaminázok)" },
      { icon: "alert", text: "Gyanták: puffadás, székrekedés, hasmenés" },
      { icon: "flame", text: "Nikotinsav: prosztaglandin-mediált kipirulás (flush)" }
    ],
    watchBefore: [
      "Terhességben és szoptatáskor statinok TILOSAK (magzati fejlődéshez koleszterin kell)!",
      "Aktív májbetegségben ellenjavallt – májenzimek és CK mérése",
      "Homozygota familiáris hypercholesterinaemiában (nincs LDL-R) a statin hatástalan"
    ],
    watchAfter: [
      "A simvastatint/lovastatint este célszerű bevenni (éjszaka csúcsosodik a koleszterinszintézis)",
      "Szokatlan izomfájdalom, gyengeség, sötét vizelet esetén azonnali orvosi jelzés!",
      "A gyanták (Questran) más gyógyszerektől 1–4 óra eltéréssel szedendők"
    ],
    criticalBanner: "Statin + fibrát (főleg gemfibrozil) kombináció jelentősen növeli a súlyos myositis/myopathia kockázatát!",
    interactions: [
      "Statin + fibrát vagy nikotinsav: fokozott myopathia/myositis kockázat – kerülni kell!",
      "CYP3A4-gátlók (makrolidok, azol gombaellenesek) növelik a simvastatin szintjét és az izomtoxicitást.",
      "Epesavkötő gyanták (cholestyramin) megkötik és gátolják a warfarin, digoxin, tiroxin és zsírban oldódó vitaminok felszívódását."
    ],
    brandNames: [
      { generic: "Simvastatin / Lovastatin", names: "Zocor, Mevacor" },
      { generic: "Pravastatin / Fluvastatin", names: "Lipostat, Lescol" },
      { generic: "Fenofibrat / Bezafibrat", names: "Lipanthyl, Lipidil, Bezalip" },
      { generic: "Gemfibrozil / Ciprofibrat", names: "Innogem, Minilip, Lipanor" },
      { generic: "Cholestyramin / Colestipol", names: "Questran, Celestid" }
    ],
    mnemonic: "„-statin” = LDL-t statikusan lent tartja (este vedd be, izomfájdalomra figyelj!). „Fibrát” = Főleg trigliceridet bont."
  },
  {
    id: "anaemia-gyogyszerei",
    number: "11",
    categoryId: "blood",
    chapter: "21. fejezet",
    title: "Anaemia gyógyszerei (Vas, B₁₂, Folsav)",
    badges: ["Vérképzést serkentő szerek", "Vas · Kobalamin · Folsav · EPO"],
    indications: [
      "Vashiányos (microcytaer hypochrom) anaemia: orális ferro (Fe²⁺) sók",
      "Anaemia perniciosa (intrinsic faktor hiány): parenterális B₁₂-vitamin",
      "Megaloblastos anaemia, terhességi profilaxis: orális folsav",
      "Krónikus vesebetegség okozta anaemia: rekombináns eritropoietin (epoetin)"
    ],
    mechanism: {
      svg: "blood",
      text: "A vas (Fe²⁺) a hem magját adja, a duodenumból aktívan szívódik fel. A B₁₂-vitamin és a folsav a tetrahidrofolsav-körön keresztül nélkülözhetetlen a DNS-szintézishez; a B₁₂ az idegsejtmembránok épségéhez is kell (metil-malonil-CoA mutáz).",
      simple: "A vas a „tégla” a hemoglobinhoz, a B₁₂ és folsav pedig a „tervrajz” (DNS) a vörösvértestek osztódásához."
    },
    sideEffects: [
      { icon: "pill", text: "Orális vas: hányinger, gyomorfájás, székrekedés/hasmenés, fekete széklet" },
      { icon: "alert", text: "Gyermekeknél vastúladagolás HALÁLOS (akár 1 g vas-szulfát!)" },
      { icon: "shield", text: "Parenterális vas: anaphylaxiás reakció, bőrelszíneződés" },
      { icon: "brain", text: "B₁₂-hiányban önálló folsav: elfedi az anaemiát, de az idegkárosodás romlik!" }
    ],
    watchBefore: [
      "Megaloblastos anaemiában TILOS B₁₂-szint tisztázása nélkül önmagában folsavat adni!",
      "Parenterális vas csak akkor indokolt, ha az orális terápia sikertelen",
      "Vastablettát gyermekek elől szigorúan elzárva kell tartani!"
    ],
    watchAfter: [
      "Vaspótlást a hemoglobin rendeződése után is hónapokig folytatni kell a raktárak feltöltéséig",
      "GI-panasz esetén dóziscsökkentés vagy étkezés közbeni bevétel segít",
      "Vastúladagolás antidotuma: DESFERROXAMIN (kelátképző)"
    ],
    criticalBanner: "B₁₂-hiányban önmagában adott folsav javítja a vérképet, de az idegrendszeri degeneráció visszafordíthatatlanul folytatódik!",
    interactions: [
      "Tetraciklinek, fluorokinolonok, antacidok, tej és tea (csersav): komplexképzés → csökken a vas ÉS az antibiotikum felszívódása (2 óra szünet!).",
      "C-vitamin fokozza a Fe²⁺ felszívódását.",
      "Phenytoin, orális fogamzásgátlók és isoniazid csökkenthetik a folsav felszívódását."
    ],
    brandNames: [
      { generic: "Vas-szulfát / Vas-komplex", names: "Sorbifer Durules, Tardyferon, Aktiferrin, Maltofer" },
      { generic: "Vas + Folsav", names: "Tardyferon Fol, Maltofer Fol, Ferro-Folgamma" },
      { generic: "Folsav / B₁₂-vitamin", names: "Folsav, Vitamin B₁₂ inj., Hydroxocobalamin" },
      { generic: "Eritropoietin", names: "Eprex, Recormon" }
    ],
    mnemonic: "„Vas a színhez (microcyta), B₁₂+Folsav a mérethez (megaloblast).” B₁₂-hiányban a folsav csak „sminkel”, az idegeket nem menti meg!"
  },
  {
    id: "kolinerg-szerek",
    number: "12",
    categoryId: "autonomic",
    chapter: "6., 8. fejezet",
    title: "Kolinerg szerek & Kolinészteráz-gátlók",
    badges: ["Paraszimpatomimetikumok", "Direkt agonisták · AChE-gátlók"],
    indications: [
      "Myasthenia gravis kezelése (pyridostigmin, neostigmin)",
      "Műtéti kompetitív izomrelaxáns hatásának felfüggesztése (neostigmin + atropin)",
      "Glaucoma – szemnyomás csökkentése (pilocarpin szemcsepp)",
      "Alzheimer-kór (centrális AChE-gátlók: donepezil, rivastigmin)"
    ],
    mechanism: {
      svg: "brain",
      text: "A direkt agonisták (pilocarpin, carbachol) a muszkarinreceptorokat izgatják. A kolinészteráz-gátlók (neostigmin, pyridostigmin, physostigmin) gátolják az ACh lebontását → nő az ACh a szinapszisban és a motoros véglemezen.",
      simple: "Feltöltik vagy megvédik az acetil-kolint: erősítik az izomösszehúzódást (nikotin-hatás) és a „pihenj-eméssz” funkciókat (muszkarin-hatás)."
    },
    sideEffects: [
      { icon: "droplet", text: "Nyálfolyás, verejtékezés, könnyezés, fokozott hörgőváladék" },
      { icon: "eye", text: "Miosis (tűhegy pupilla), homályos távolbalátás" },
      { icon: "heart", text: "Bradycardia, hipotónia, bronchospasmus" },
      { icon: "pill", text: "Hasi görcsök, hányinger, hasmenés" }
    ],
    watchBefore: [
      "Mechanikus bélelzáródás vagy húgyúti akadály esetén ellenjavallt!",
      "Asthma bronchiale, bradycardia, aktív gyomorfekély: óvatosság",
      "A kvaterner aminok (neostigmin, pyridostigmin) nem jutnak be az agyba, a tercier physostigmin igen!"
    ],
    watchAfter: [
      "Myasthenia gravisban túladagolás → kolinerg krízis (izomgyengeség fokozódik!)",
      "Műtéti antagonizáláskor a muszkarin-mellékhatások kivédésére atropint adnak mellé",
      "Szerves foszfát (rovarirtó) mérgezés = irreverzibilis gátlás → Atropin + korai Pralidoxim!"
    ],
    criticalBanner: "Szerves foszfát mérgezésnél a pralidoximot KORÁN kell adni, mert az „öregedés” után az enzim-foszfát kötés nem bontható!",
    interactions: [
      "Atropin és antikolinerg szerek antagonizálják a muszkarin-hatásokat.",
      "β-blokkolókkal együtt fokozott bradycardia és AV-blokk kockázata.",
      "Aminoglikozidok csökkentik az ACh-felszabadulást → ronthatják a myasthenia gravist!"
    ],
    brandNames: [
      { generic: "Pyridostigmin / Neostigmin", names: "Mestinon, Stigmosan" },
      { generic: "Distigmin / Galantamin", names: "Ubretid, Nivalin" },
      { generic: "Pilocarpin", names: "Salagen, Humacarpin, Pilogel HS" },
      { generic: "Donepezil / Rivastigmin", names: "Aricept, Exelon" }
    ],
    mnemonic: "SLUDGE (mérgezés/túlsúly): Salivatio (nyál), Lacrimatio (könny), Urinatio, Defecatio, GI-görcs, Emesis + Miosis!"
  },
  {
    id: "antikolinerg-szerek",
    number: "13",
    categoryId: "autonomic",
    chapter: "8., 10., 11., 13., 26. fejezet",
    title: "Muszkarin-antagonisták (Antikolinergek)",
    badges: ["Paraszimpatolitikumok", "Atropin · Hyoscin · Ipratropium"],
    indications: [
      "Anesztézia premedikáció (vagusreflex / bradycardia és nyálzás gátlása: atropin, hyoscin)",
      "Asthma és COPD hörgőtágítás (inhalációs ipratropium)",
      "Szemtükrözéshez pupillatágítás (tropicamid, cyclopentolat)",
      "Tengeribetegség (hyoscin), Parkinson-tremor (biperiden), bélgörcsök"
    ],
    mechanism: {
      svg: "brain",
      text: "Kompetitíven gátolják az acetil-kolin kötődését a posztganglionáris paraszimpatikus muszkarinreceptorokon (M₁–M₃). A legérzékenyebbek a nyál-, hörgő- és verejtékmirigyek, majd a pupilla, a szív, a bél/hólyag, végül a gyomorsav.",
      simple: "Leállítják a paraszimpatikus „féket” és kiszárítják a mirigyeket – a pupilla kitágul, a szív gyorsul, a hörgő és bél elernyed."
    },
    sideEffects: [
      { icon: "flame", text: "Szájszárazság, csökkent verejtékezés (meleg, kipirult bőr)" },
      { icon: "eye", text: "Mydriasis (pupillatágulat), homályos látás (cycloplegia)" },
      { icon: "heart", text: "Tachycardia (alacsony atropin dózisnál átmeneti bradycardia)" },
      { icon: "alert", text: "Székrekedés, vizeletretenció, időseknél zavartság/hallucináció" }
    ],
    watchBefore: [
      "Zárt zugú glaucoma (akut rohamot válthat ki!): SZIGORÚAN TILOS!",
      "Prosztata-megnagyobbodás (vizeletelakadás!), bélrenyheség",
      "Idős, demens betegeknél centrális antikolinerg delírium veszélye"
    ],
    watchAfter: [
      "Szemcsepp (tropicamid) után a beteg ne vezessen (homályos látás, fényérzékenység)",
      "Ipratropium inhalálva alig szívódik fel, ritkán okoz szisztémás mellékhatást",
      "Hyoscin (scopolamin) erősen szedál és amnéziát okozhat"
    ],
    criticalBanner: "Zárt zugú glaucomában és súlyos prosztata-hiperpláziában ellenjavallt! Időseknél erős memóriazavart és delíriumot okozhat.",
    interactions: [
      "Triciklikus antidepresszánsok, régi antihisztaminok, fenotiazinok: összeadódó antikolinerg terhelés (szájszárazság, delírium, vizeletretenció)!",
      "Lassítják a gyomorürülést → módosítják más gyógyszerek felszívódását.",
      "Antagonizálják a metoclopramid prokinetikus hatását."
    ],
    brandNames: [
      { generic: "Atropin", names: "Atropinum sulfuricum inj." },
      { generic: "Ipratropium", names: "Atrovent aerosol/oldat" },
      { generic: "Tropicamid / Cyclopentolat", names: "Mydriacyl, Mydrum, Humapent" },
      { generic: "Biperiden / Procyclidin", names: "Akineton, Kemadrin" },
      { generic: "Otilonium / Pinaverium", names: "Spasmomen, Dicetel" }
    ],
    mnemonic: "Atropin-mérgezés klasszikusa: „Vörös mint a cékla, száraz mint a tapló, vak mint a denevér, forró mint a kemence, bolond mint a kalapos.”"
  },
  {
    id: "szimpatomimetikumok",
    number: "14",
    categoryId: "autonomic",
    chapter: "9., 11., 15., 18. fejezet",
    title: "Szimpatomimetikumok (Adrenerg agonisták)",
    badges: ["α₁ · α₂ · β₁ · β₂ agonisták", "Adrenalin · Dobutamin · Clonidin"],
    indications: [
      "Anaphylaxiás sokk első és életmentő szere: im. ADRENALIN!",
      "Akut kardiogén sokk / súlyos szívelégtelenség (dobutamin, dopamin)",
      "Orrdugulás, pupillatágítás, helyi érzéstelenítő mellé (α₁: phenylephrin)",
      "Terhességi / centrális hypertonia (α₂: methyldopa, clonidin)"
    ],
    mechanism: {
      svg: "heart",
      text: "Direkt α₁ (vazokonstrikció, pupillatágulat), α₂ (preszinaptikus negatív feedback → csökken a szimpatikus tónus), β₁ (szívfrekvencia és -erő ↑), β₂ (hörgőtágulat, izomér-tágulat) aktiváció, vagy indirekt NA-felszabadítás (ephedrin).",
      simple: "A „üss vagy fuss” reakciót kapcsolják be célzottan – a receptor altípustól függően ereket szűkítenek, szívet hajtanak vagy hörgőt tágítanak."
    },
    sideEffects: [
      { icon: "heart", text: "Tachycardia, palpitáció, arrhythmiák, angina-provokáció" },
      { icon: "flame", text: "Vérnyomáskiugrás (α₁), fejfájás, hideg végtag" },
      { icon: "zap", text: "Tremor, nyugtalanság, álmatlanság (főleg ephedrin)" },
      { icon: "moon", text: "Methyldopa: álmosság, Coombs-pozitivitás (20%), haemolyticus anaemia" }
    ],
    watchBefore: [
      "Anaphylaxiában azonnal im. adrenalin (10 percenként ismételhető), ne várj a szteroidra!",
      "Kéz-/lábujjak helyi érzéstelenítésénél vazokonstriktor TILOS (nekrózis/gangraena)!",
      "Hyperthyreosis, súlyos szívkoszorúér-betegség esetén nagy óvatosság"
    ],
    watchAfter: [
      "Clonidin szedésének hirtelen abbahagyása súlyos REBOUND HYPERTONIÁT okoz!",
      "Orrnyálkahártya-lohasztó (α₁) tartós használata nyálkahártya-duzzanatot (rebound) okoz",
      "Halothan narkózisban adrenalin kamrafibrillációt provokálhat"
    ],
    criticalBanner: "Clonidint hirtelen abbahagyni TILOS (rebound hipertóniás krízis)! MAO-gátlót szedőnek ephedrin/orrdugulás-csökkentő életveszélyes!",
    interactions: [
      "MAO-gátlók + indirekt szimpatomimetikumok (ephedrin, köhögés/nátha elleni szerek): életveszélyes HYPERTONIÁS KRÍZIS!",
      "Nem szelektív β-blokkoló + adrenalin: a β₂-értágulat gátolt, az α₁ túlsúlyba kerül → súlyos vérnyomáskiugrás!",
      "Triciklikus antidepresszánsok potencírozzák az adrenalin és noradrenalin hatását."
    ],
    brandNames: [
      { generic: "Adrenalin (Epinephrin)", names: "Tonogen inj." },
      { generic: "Dobutamin / Dopamin", names: "Dobutrex, Dopamin Giulini" },
      { generic: "Methyldopa / Moxonidin", names: "Dopegyt, Physiotens, Cynt" },
      { generic: "Ephedrin / Midodrin", names: "Epherit, Gutron" }
    ],
    mnemonic: "α₁ = Szűkít, α₂ = Fékez (centrálisan lekapcsolja a szimpatikust!), β₁ = 1 szív (pörget), β₂ = 2 tüdő (tágít)."
  },
  {
    id: "szemeszet-glaucoma",
    number: "15",
    categoryId: "autonomic",
    chapter: "10. fejezet",
    title: "Szemészeti & Glaucoma-ellenes szerek",
    badges: ["IOP-csökkentők & Mydriatikumok", "Szemcseppek · S01"],
    indications: [
      "Nyílt zugú glaucoma (zöldhályog): β-blokkoló (timolol), prosztaglandin (latanoprost), dorzolamid",
      "Akut zárt zugú glaucoma roham: pilocarpin + iv. acetazolamid + iv. mannit",
      "Szemtükrözéshez pupillatágítás: tropicamid, cyclopentolat, phenylephrin",
      "Allergiás conjunctivitis: kromoglikát, levocabastin"
    ],
    mechanism: {
      svg: "eye",
      text: "A csarnokvíz termelését csökkentik a β-blokkolók (timolol) és karboanhidráz-gátlók (acetazolamid, dorzolamid); az elfolyást fokozzák a miotikumok (pilocarpin → megfeszíti a trabecularis hálózatot) és a latanoprost.",
      simple: "A szem „csapját elzárják” (kevesebb csarnokvíz termelődik), vagy a „lefolyóját kitágítják” – így csökken a látóideget nyomó szemnyomás."
    },
    sideEffects: [
      { icon: "wind", text: "Timolol szemcsepp felszívódva: bronchospasmus, bradycardia!" },
      { icon: "eye", text: "Pilocarpin: miosis, rossz esti látás, akkomodációs görcs" },
      { icon: "alert", text: "Mydriatikumok (60 év felett): akut zárt zugú glaucoma roham!" },
      { icon: "sun", text: "Helyi szteroid szemcsepp: cataracta, fertőzések rosszabbodása, IOP ↑" }
    ],
    watchBefore: [
      "Timolol szemcsepp asztmában, szívelégtelenségben, bradycardiában KERÜLENDŐ!",
      "Szteroid szemcseppet fertőzött (főleg herpeszes!) szemre antibiotikum/antivirális fedezet nélkül TILOS adni!",
      "Chloroquin és szteroidok szisztémásan is károsítják a szemet (retinopathia, cataracta)"
    ],
    watchAfter: [
      "Cseppentés után a belső szemzug 1 perces leszorítása csökkenti a szisztémás felszívódást!",
      "Több szemcsepp között legalább 5–10 perc szünetet kell tartani",
      "Kontaktlencsét cseppentés előtt ki kell venni (tartósítószer miatt)"
    ],
    criticalBanner: "A timolol szemcsepp is bejut a szisztémás keringésbe – asztmásokban súlyos hörgőgörcsöt válthat ki!",
    interactions: [
      "Timolol szemcsepp + szisztémás β-blokkoló vagy verapamil: additív bradycardia és AV-blokk.",
      "Acetazolamid (szisztémás CA-gátló) metabolikus acidózist és K⁺-vesztést okozhat.",
      "Guanetidin fokozza az adrenalin szemészeti hatását."
    ],
    brandNames: [
      { generic: "Timolol / Betaxolol", names: "Timoptic, Arutimol, Cusimolol, Betoptic" },
      { generic: "Latanoprost / Dorzolamid", names: "Xalatan, Trusopt" },
      { generic: "Pilocarpin / Acetazolamid", names: "Humacarpin, Pilogel HS, HUMA-Zolamide" },
      { generic: "Tropicamid / Kromoglikát", names: "Mydriacyl, Mydrum, Lecrolyn, Taleum" }
    ],
    mnemonic: "„Timolol zárja a csapot, Pilocarpin nyitja a lefolyót.” A belső szemzug leszorítása megvédi a tüdőt és a szívet a szemcsepptől!"
  },
  {
    id: "asthma-gyogyszerei",
    number: "16",
    categoryId: "autonomic",
    chapter: "11. fejezet",
    title: "Asthma gyógyszerei (Hörgőtágítók & ICS)",
    badges: ["Rohamoldók & Fenntartók", "β₂-agonisták · ICS · Xantin · LTRA"],
    indications: [
      "Akut asztmás roham oldása: rövid hatású inhalációs β₂-agonista (salbutamol, fenoterol)",
      "Krónikus asztma gyulladáscsökkentő fenntartó kezelése: inhalációs szteroidok (ICS)",
      "Kiegészítő / éjszakai rohamok: hosszú hatású β₂ (salmeterol), ipratropium, theophyllin, montelukast",
      "Status asthmaticus: O₂ + salbutamol + iv. hydrocortison + ipratropium"
    ],
    mechanism: {
      svg: "lungs",
      text: "β₂-agonisták: emelik a hörgősimaizom cAMP-szintjét → elernyedés. Inhalációs glükokortikoidok (ICS): csökkentik a nyálkahártya-gyulladást, ödémát és nyákképződést. Ipratropium: M-blokk (vagusreflex gátlás). Theophyllin: PDE-gátlás (cAMP ↑).",
      simple: "A rohamoldó azonnal kinyitja a görcsös hörgőket, a szteroid-inhalátor pedig napok alatt lehúzza a háttérben lévő gyulladást."
    },
    sideEffects: [
      { icon: "zap", text: "β₂-agonisták: finom kézremegés (tremor), tachycardia, nyugtalanság" },
      { icon: "pill", text: "Inhalációs szteroidok: szájpenész (Candida), rekedtség" },
      { icon: "alert", text: "Theophyllin (szűk index: 10–20 mg/l): hányás, álmatlanság, >25 mg/l arrhythmia, görcs!" },
      { icon: "droplet", text: "Ipratropium: ritkán szájszárazság, vizeletürítési nehézség" }
    ],
    watchBefore: [
      "A salmeterol lassan hat → AKUT ROHAMOLDÁSRA NEM ALKALMAS!",
      "A kromoglikát csak profilaktikum, hetek alatt hat, rohamban hatástalan",
      "Theophyllin-szedőnél dohányzás és CYP-interakciók ellenőrzése!"
    ],
    watchAfter: [
      "Inhalációs szteroid használata után MINDIG szájöblítés/víz kiköpése (szájpenész ellen)!",
      "Ha a rohamoldót (salbutamol) naponta többször kell használni → gyulladáscsökkentő ICS beállítása kell",
      "Helyes inhalációs technika (belégzés-összehangolás / spacer) ellenőrzése a patikában!"
    ],
    criticalBanner: "Inhalációs szteroid után kötelező a szájöblítés! A salmeterol nem rohamoldó! A theophyllin 25 mg/l felett halálos arrhythmiát és görcsöt okozhat!",
    interactions: [
      "Theophyllin + CYP-gátlók (cimetidin, erythromycin, clarithromycin, ciprofloxacin): Theophyllin-szint megugrik → TOXICITÁS!",
      "Theophyllin + CYP-induktorok (carbamazepin, phenytoin, dohányzás): csökken a hatásosság.",
      "β-blokkolók (még a szemcseppek is!) antagonizálják a β₂-agonistákat és súlyos rohamot válthatnak ki."
    ],
    brandNames: [
      { generic: "Salbutamol / Fenoterol", names: "Ventolin, Buventol, Berotec, Berodual" },
      { generic: "Salmeterol / Formoterol", names: "Serevent, Oxis Turbuhaler" },
      { generic: "Budesonid / Fluticason / Beclomethason", names: "Pulmicort, Flixotide, Aldecin, Beclocort" },
      { generic: "Theophyllin / Aminophyllin", names: "Euphylong, Theospirex, Retafyllin, Diaphyllin" },
      { generic: "Ipratropium / Montelukast", names: "Atrovent, Singulair" }
    ],
    mnemonic: "„Kék (Ventolin) = Rohamoldó gyorsan; Barna/Narancs (ICS) = Gyulladásgátló naponta + Szájöblítés!” Theophyllin: 10–20 jó, >25 baj!"
  },
  {
    id: "antihisztaminok",
    number: "17",
    categoryId: "autonomic",
    chapter: "11., 30. fejezet",
    title: "Antihisztaminok (H₁-antagonisták)",
    badges: ["1. generáció (szedatív) & 2. generáció", "Allergia · Urticaria · Szédülés"],
    indications: [
      "Allergiás rhinitis (szénanátha), urticaria (csalánkiütés), viszketés",
      "Gyógyszer-kiütések, rovarcsípések, anaphylaxis kiegészítő kezelése (iv.)",
      "Tengeribetegség és vestibularis szédülés (dimenhydrinat, cinnarizin, promethazin)"
    ],
    mechanism: {
      svg: "lungs",
      text: "Kompetitíven gátolják a hisztamin kötődését a H₁-receptorokon (erek, hörgők, idegvégződések). Az 1. generációs szerek átjutnak a vér-agy gáton és muszkarin-antagonista hatásúak is; a 2. generációsak nem jutnak be az agyba.",
      simple: "Elfoglalják a hisztamin helyét, így hiába szabadul fel a hízósejtből, nem tud viszketést, tüsszögést és csalánkiütést okozni."
    },
    sideEffects: [
      { icon: "moon", text: "1. generáció: erős álmosság, lassult reakcióidő" },
      { icon: "flame", text: "1. generáció: szájszárazság, homályos látás, vizeletretenció" },
      { icon: "heart", text: "Terfenadin / astemizol: ritkán súlyos szív-arrhythmia (QT ↑)!" },
      { icon: "zap", text: "Epilepsziásoknál csökkenthetik a görcsküszöböt" }
    ],
    watchBefore: [
      "1. generációs szerek autóvezetés, gépkezelés előtt KERÜLENDŐK!",
      "Glaucoma, prosztata-megnagyobbodás: 1. generáció óvatosan (antikolinerg)",
      "Anaphylaxiás sokkban az antihisztamin NEM pótolja az azonnali adrenalint!"
    ],
    watchAfter: [
      "2. generációs szerek (cetirizin, loratadin) napi 1×, nappali munkához biztonságosabbak",
      "Tengeribetegségre (Daedalon, Stugeron) utazás előtt 1–2 órával bevenni",
      "Szénanáthában orrdugulásra nazális szteroid gyakran hatásosabb"
    ],
    criticalBanner: "Terfenadin/astemizol + makrolid antibiotikum vagy azol gombaellenes = életveszélyes kamrai arrhythmia (QT-megnyúlás)!",
    interactions: [
      "1. generációs antihisztaminok + alkohol, benzodiazepinek, opioidok: fokozott központi idegrendszeri szedáció!",
      "Terfenadin / astemizol + CYP-gátlók (erythromycin, ketoconazol) vagy TCA: súlyos proarrhythmogén hatás!",
      "Antikolinerg szerekkel (TCA, atropin) az 1. generációs szerek szájszárazsága összeadódik."
    ],
    brandNames: [
      { generic: "Cetirizin / Loratadin (2. gen.)", names: "Zyrtec, Claritine" },
      { generic: "Chloropyramin / Clemastin (1. gen.)", names: "Suprastin, Tavegyl" },
      { generic: "Dimetinden / Promethazin (1. gen.)", names: "Fenistil, Pipolphen" },
      { generic: "Dimenhydrinat / Cinnarizin", names: "Daedalon, Daedalonetta, Stugeron" }
    ],
    mnemonic: "1. gen. = „Átjut az agyba → Álmosít és kiszárít” (Suprastin, Pipolphen). 2. gen. = „Kint marad → Nappal is tiszta fej” (Zyrtec, Claritine)."
  },
  {
    id: "ppi-es-h2-blokkolok",
    number: "18",
    categoryId: "gi",
    chapter: "12. fejezet",
    title: "Protonpumpa-gátlók (PPI) & H₂-blokkolók",
    badges: ["Gyomorsavszekréció-csökkentők", "végződés: -prazol / -tidin"],
    indications: [
      "Gyomor- és nyombélfekély (ulcus pepticum)",
      "Reflux betegség (GERD / reflux oesophagitis)",
      "Zollinger-Ellison-szindróma (PPI kiemelten hatásos)",
      "NSAID-kezelés melletti gyomorvédelem és H. pylori eradikáció része"
    ],
    mechanism: {
      svg: "stomach",
      text: "PPI-k (omeprazol, pantoprazol): savas közegben aktiválódva irreverzibilisen gátolják a parietalis sejtek H⁺/K⁺-ATP-áz protonpumpáját (csak új enzim szintézise után indul újra a sav!). H₂-blokkolók (famotidin, ranitidin): gátolják a hisztamin-indukált savszekréciót.",
      simple: "A H₂-blokkoló csak az egyik sav-bekapcsoló gombot zárja le, a PPI viszont magát a végső „savpumpát” kapcsolja ki."
    },
    sideEffects: [
      { icon: "pill", text: "Enyhe GI-tünetek: fejfájás, hasmenés, puffadás" },
      { icon: "alert", text: "Cimetidin: antiandrogén hatás (gynaecomastia) és erős CYP-gátlás!" },
      { icon: "shield", text: "Tartós teljes savgátlás: fertőzésveszély, B₁₂/Mg/Ca felszívódás ↓" },
      { icon: "flame", text: "Hirtelen abbahagyásnál átmeneti sav-rebound" }
    ],
    watchBefore: [
      "Riasztó tünetek (fogyás, nyelési nehezítettség, vérhányás) esetén orvosi kivizsgálás kell!",
      "Cimetidin helyett válassz famotidint vagy PPI-t a súlyos interakciók miatt",
      "PPI-k bélben oldódó kapszuláit/tablettáit NEM szabad szétrágni!"
    ],
    watchAfter: [
      "PPI bevétel: reggel, ÉHGYOMORRA, étkezés előtt 30 perccel (az aktív pumpákat gátolja!)",
      "A fekély gyógyulása után H. pylori fennállása esetén nagy a kiújulás esélye",
      "H₂-blokkolókat esti savtörés ellen lefekvéskor is gyakran adják"
    ],
    criticalBanner: "A PPI-t éhgyomorra, étkezés előtt 30 perccel kell bevenni, szétrágás nélkül! A cimetidin erős CYP450-gátló!",
    interactions: [
      "Cimetidin erősen gátolja a CYP450 rendszert → veszélyesen emeli a WARFARIN, PHENYTOIN és THEOPHYLLIN szintjét!",
      "Magasabb gyomor-pH csökkenti a ketoconazol, itraconazol és vaskészítmények felszívódását.",
      "Pantoprazolnak kevesebb a CYP-interakciója, mint az omeprazolnak."
    ],
    brandNames: [
      { generic: "Omeprazol / Lansoprazol", names: "Losec, Crismel, Lansone" },
      { generic: "Pantoprazol", names: "Controloc" },
      { generic: "Famotidin", names: "Quamatel, Quamatel mini" },
      { generic: "Ranitidin / Cimetidin", names: "Zantac, Ulceran, Umaren, Histodil" }
    ],
    mnemonic: "„-prazol” = Pumpát zár (reggel éhgyomorra, szétrágni tilos!). „-tidin” = Hisztamin H₂-t zár (Cimetidin = CYP-gátló + gynaecomastia!)."
  },
  {
    id: "antacidok-gastroprotektiv",
    number: "19",
    categoryId: "gi",
    chapter: "12. fejezet",
    title: "Antacidok, Gastroprotektívek & H. pylori",
    badges: ["Savkötők · Nyálkahártya-védők", "Hármas eradikációs terápia"],
    indications: [
      "Gyomorégés, savtúltengés, enyhe reflux gyors tüneti enyhítése (antacidok)",
      "Fekélyalap fizikai védelme (sucralfat, bizmut-kelát)",
      "NSAID okozta fekély megelőzése (misoprostol – PGE₁ analóg)",
      "Helicobacter pylori eradikáció (PPI + 2 antibiotikum 7–14 napig)"
    ],
    mechanism: {
      svg: "stomach",
      text: "Antacidok (Mg/Al-hidroxid, CaCO₃): közvetlenül semlegesítik a sósavat. Sucralfat és bizmut: savas közegben (pH < 4) ragadós gélt képezve bevonják a fekélykrátert. Misoprostol: pótolja a védő PGE₁-et (nyák + HCO₃⁻ ↑). H. pylori kezelés: elpusztítja a savképződést fokozó baktériumot.",
      simple: "Az antacidok gyorsan „eloltják” a savat, a sucralfat/bizmut pedig védő „tapaszt” húz a fekélyre."
    },
    sideEffects: [
      { icon: "pill", text: "Mg-sók: hasmenés; Al-sók: székrekedés (ezért kombinálják!)" },
      { icon: "alert", text: "Bizmut: feketére színezi a székletet és a nyelvet/fogakat!" },
      { icon: "droplet", text: "NaHCO₃ (szódabikarbóna): sav-rebound, szisztémás alkalózis, Na⁺-terhelés" },
      { icon: "baby", text: "Misoprostol: méhösszehúzó → TERHESSÉGBEN SZIGORÚAN TILOS!" }
    ],
    watchBefore: [
      "Sucralfatot és bizmutot ÉHGYOMORRA kell bevenni (különben ételfehérjékhez kötődnek)!",
      "Misoprostol fogamzóképes nőknél csak biztos fogamzásgátlás mellett (abortív!)",
      "Veseelégtelenségben az Al³⁺- és Mg²⁺-tartalmú antacidok kumulálódhatnak"
    ],
    watchAfter: [
      "Bizmut-kezelésnél figyelmeztesd a beteget a fekete székletre (ne keverje össze gyomorvérzéssel!)",
      "Antacidot és más gyógyszert legalább 2 óra különbséggel vegyen be",
      "H. pylori terápia (pl. omeprazol + clarithromycin + metronidazol/amoxicillin): 95%-ban sikeres, végig kell szedni!"
    ],
    criticalBanner: "Sucralfat és antacidok más gyógyszerektől 2 óra eltéréssel szedendők! Misoprostol terhességben TILOS!",
    interactions: [
      "Al³⁺/Mg²⁺ antacidok és sucralfat komplexet képeznek a TETRACIKLINEKKEL, FLUOROKINOLONOKKAL és VASSAL → felszívódásuk gátolt!",
      "Antacidok rontják a sucralfat hatását (mert a sucralfatnak savas pH < 4 kell a gélképzéshez!).",
      "Metronidazol a H. pylori kúrában: alkohollal diszulfirám-szerű reakció!"
    ],
    brandNames: [
      { generic: "Al + Mg antacidok", names: "Almagel, Maalox, Malugel, Tisacid, Talcid" },
      { generic: "Ca + Mg antacid", names: "Rennie" },
      { generic: "Sucralfat / Bizmut", names: "Venter, Ulcogant, De-Nol" },
      { generic: "Misoprostol", names: "Cytotec 200" }
    ],
    mnemonic: "„Mg = Megy a has (laxatív), Al = Áll a széklet (obstipál).” Bizmut = fekete széklet, Sucralfat = savas ragasztó éhgyomorra!"
  },
  {
    id: "hashajtok-hasmenesgatlo",
    number: "20",
    categoryId: "gi",
    chapter: "13. fejezet",
    title: "Hashajtók, Hasmenésgátlók & Prokinetikumok",
    badges: ["Bélmotilitás-szabályozók", "Laxatívum · Antidiarrhoica · Görcsoldó"],
    indications: [
      "Székrekedés: salakképzők (rost), ozmotikusak (lactulosum), stimulálók (bisacodyl, senna, Na-pikoszulfát)",
      "Akut nem fertőzéses hasmenés tüneti kezelése: loperamid, diosmectit, aktív szén",
      "Reflux, gyomorpangás, migrénes hányinger: metoclopramid, domperidon",
      "Bél-, epe-, vesegörcs: drotaverin, papaverin"
    ],
    mechanism: {
      svg: "stomach",
      text: "Ozmotikus hashajtók: vizet tartanak vissza a bélben. Stimulálók: a plexus myentericust izgatják. Loperamid: perifériás μ-opioid receptoron gátolja az ACh-felszabadulást (nem jut be az agyba!). Metoclopramid/domperidon: D₂-gátlás + ACh-felszabadítás → gyorsítja a gyomorürülést.",
      simple: "A hashajtók gyorsítják a béltranzitot, a loperamid „befékezi” a bélfal idegeit, a prokinetikumok pedig lefelé tolják a gyomortartalmat."
    },
    sideEffects: [
      { icon: "alert", text: "Stimuláló hashajtók: hasi görcsök, tartósan K⁺-vesztés és bélrenyheség!" },
      { icon: "brain", text: "Metoclopramid: extrapiramidális tünetek, akut dystonia (főleg fiataloknál!)" },
      { icon: "droplet", text: "Folyékony paraffin tartósan: A-, D-vitamin felszívódási zavar" },
      { icon: "pill", text: "Loperamid: székrekedés, bélelzáródás veszélye fertőzéses hasmenésben" }
    ],
    watchBefore: [
      "Hasmenésnél a legfontosabb a FOLYADÉK- ÉS ELEKTROLITPÓTLÁS (ORS), főleg gyermekeknél!",
      "Lázas, véres székletű (invazív bakteriális) hasmenésben loperamid TILOS!",
      "Hashajtót tisztázatlan hasi fájdalom, bélelzáródás gyanúja esetén ne adj!"
    ],
    watchAfter: [
      "Stimuláló hashajtókat (senna, bisacodyl, Guttalax) csak rövid ideig – hozzászokás veszélye!",
      "Salakképzők és ozmotikus hashajtók (lactulosum) mellé bőséges vízfogyasztás kell",
      "Domperidon nem jut át a vér-agy gáton → sokkal kevesebb neurológiai mellékhatás, mint a metoclopramidnál"
    ],
    criticalBanner: "Lázas, véres hasmenésben loperamid TILOS! Gyermekeknél a kiszáradás megelőzése (ORS) életmentő első lépés.",
    interactions: [
      "Krónikus stimuláló hashajtó okozta hypokalaemia fokozza a DIGOXIN toxicitását!",
      "Aktív szén és Smecta (adszorbensek) megkötik a többi bevett gyógyszert → legalább 2 óra különbség!",
      "Metoclopramid gyorsítja a gyomorürülést (migrénben javítja a fájdalomcsillapító felszívódását), de levodopával ellentétes hatású."
    ],
    brandNames: [
      { generic: "Lactulosum / Na-pikoszulfát / Senna", names: "Duphalac, Laevolac, Guttalax, Tisasen" },
      { generic: "Loperamid / Diosmectit / Diphenoxylat", names: "Imodium, Lopedium, Smecta, Reasec" },
      { generic: "Metoclopramid / Domperidon", names: "Cerucal, Paspertin, Motilium" },
      { generic: "Drotaverin / Simethicon", names: "No-Spa, Espumisan" }
    ],
    mnemonic: "Loperamid = „Lassít, de nem jut az agyba” (opioid hatás csak a bélben!). Domperidon = „D₂-blokk kívül” (nem okoz dystoniát)."
  },
  {
    id: "ibd-epe-pancreas",
    number: "21",
    categoryId: "gi",
    chapter: "13. fejezet",
    title: "IBD-szerek, Epekőoldók & Enzimpótlók",
    badges: ["Aminoszalicilátok · Epesavak", "Mesalazin · Ursofalk · Pancreatin"],
    indications: [
      "Colitis ulcerosa és Crohn-betegség fenntartó kezelése (mesalazin, sulfasalazin)",
      "IBD akut fellángolása (helyi/orális budesonid, prednisolon, azathioprin)",
      "Apró, nem meszesedett koleszterin epekövek oldása (ursodezoxikólsav)",
      "Hasnyálmirigy-elégtelenség, krónikus pancreatitis, cisztás fibrózis (pancreatin)"
    ],
    mechanism: {
      svg: "stomach",
      text: "Sulfasalazin: a vastagbél-baktériumok aktív 5-aminoszalicilsavra (5-ASA, lokális gyulladásgátló) és szulfapiridinre hasítják. A mesalazin már tiszta, bélben oldódó 5-ASA. Ursodezoxikólsav: csökkenti az epe koleszterintelítettségét. Pancreatin: lipáz, amiláz, proteáz pótlás.",
      simple: "A mesalazin célzottan a vastagbél falán csillapítja a gyulladást; a pancreatin pedig elvégzi a zsírok és fehérjék emésztését a beteg hasnyálmirigy helyett."
    },
    sideEffects: [
      { icon: "alert", text: "Sulfasalazin (szulfapiridin miatt): hányinger, kiütés, vérképzési zavarok!" },
      { icon: "pill", text: "Kenodezoxikólsav: gyakori hasmenés, ritkán májenzim-emelkedés" },
      { icon: "flame", text: "Pancreatin szétrágva: szájnyálkahártya-irritáció" },
      { icon: "droplet", text: "Mesalazin: ritkán vesefunkció-csökkenés, fejfájás" }
    ],
    watchBefore: [
      "Szulfonamid- vagy szalicilát-allergiás betegnél sulfasalazin ellenjavallt!",
      "Epekőoldás csak apró, koleszterin (nem elmeszesedett) köveknél hatásos",
      "Oralis lassú felszabadulású budesonid (Entocort/Budenofalk) alig okoz mellékvese-szuppressziót"
    ],
    watchAfter: [
      "Pancreatin kapszulát MINDIG étkezés közben, egészben (vagy pelleteket savas ételben, nem szétrágva!) bevenni!",
      "Bélben oldódó mesalazin tablettát nem szabad összetörni",
      "Sulfasalazin narancssárgára színezheti a vizeletet és a lágy kontaktlencsét"
    ],
    criticalBanner: "A pancreatin enzimeket a gyomorsav tönkreteszi – ezért mindig étkezés közben, bélben oldódó formában, szétrágás nélkül szedendő!",
    interactions: [
      "Sulfasalazin gátolja a folsav felszívódását (folsavpótlás javasolt) és csökkentheti a digoxin szintjét.",
      "Antacidok idő előtt feloldhatják a bélben oldódó pancreatin és mesalazin bevonatát!",
      "Epesavkötő gyanták (cholestyramin) megkötik az ursodezoxikólsavat → hatástalanná teszik!"
    ],
    brandNames: [
      { generic: "Mesalazin / Olsalazin", names: "Salofalk, HUMA-Col-Asa, Dipentum" },
      { generic: "Sulfasalazin / Budesonid", names: "Salazopyrin EN, Budenofalk, Entocort" },
      { generic: "Ursodezoxikólsav / Chenodeoxikólsav", names: "Ursofalk, Chenofalk" },
      { generic: "Pancreatin", names: "Kreon, Panzytrat, Neo-Panpur, Dipankrin" }
    ],
    mnemonic: "Sulfasalazin = „5-ASA (gyógyít) + Szulfapiridin (mellékhatást okoz)”; a Mesalazin már csak a tiszta 5-ASA! Kreon = „Kajával együtt”!"
  }
];
