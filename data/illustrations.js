// Egyedi, tiszta orvosi/farmakológiai SVG illusztrációk a "HOGYAN HAT" dobozhoz
window.PHARMA_ILLUSTRATIONS = {
  heart: `
    <svg viewBox="0 0 260 124" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Stressz nyilak (visszapattanó inger) -->
      <g stroke="#475569" stroke-width="1.6" stroke-linecap="round">
        <line x1="16" y1="30" x2="62" y2="44" />
        <polyline points="56,39 63,44 55,47" />
        <line x1="16" y1="54" x2="58" y2="62" />
        <polyline points="52,58 59,62 51,65" />
        <line x1="16" y1="78" x2="62" y2="78" />
        <polyline points="55,74 63,78 55,82" />
      </g>
      <!-- Szív illusztráció -->
      <path d="M126 30 C114 14 86 18 82 42 C78 68 106 88 126 104 C146 88 174 68 170 42 C166 18 138 14 126 30 Z" fill="#F28B82" stroke="#1E293B" stroke-width="1.8"/>
      <path d="M122 26 C122 14 136 10 144 16 C150 20 150 30 146 34" stroke="#E0635A" stroke-width="6" stroke-linecap="round"/>
      <path d="M104 28 L104 16" stroke="#60A5FA" stroke-width="5" stroke-linecap="round"/>
      <!-- Receptor zárak a szíven -->
      <g fill="#FFFFFF" stroke="#1E293B" stroke-width="1.4">
        <circle cx="102" cy="52" r="6"/>
        <rect x="99.5" y="56" width="5" height="6" rx="1"/>
        <circle cx="126" cy="70" r="6"/>
        <rect x="123.5" y="74" width="5" height="6" rx="1"/>
        <circle cx="148" cy="50" r="6"/>
        <rect x="145.5" y="54" width="5" height="6" rx="1"/>
      </g>
      <!-- Tüdő oldalt -->
      <g transform="translate(184, 22)">
        <path d="M24 2 L24 22" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
        <path d="M20 14 C10 16 4 28 4 44 C4 54 12 58 20 56 C22 55 22 44 22 24 Z" fill="#FCD34D" stroke="#1E293B" stroke-width="1.5"/>
        <path d="M28 14 C38 16 44 28 44 44 C44 54 36 58 28 56 C26 55 26 44 26 24 Z" fill="#5EEAD4" stroke="#1E293B" stroke-width="1.5"/>
      </g>
      <!-- EKG vonal -->
      <polyline points="24,114 78,114 86,102 93,120 100,114 150,114 158,102 165,120 172,114 236,114" stroke="#334155" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  vessel: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Szűkült érszakasz -> tágult érszakasz -->
      <path d="M18 38 C70 38 92 48 130 48 C168 48 190 28 242 28" stroke="#D94854" stroke-width="5" stroke-linecap="round"/>
      <path d="M18 82 C70 82 92 72 130 72 C168 72 190 92 242 92" stroke="#D94854" stroke-width="5" stroke-linecap="round"/>
      <path d="M18 42 C70 42 92 52 130 52 C168 52 190 32 242 32 L242 88 C190 88 168 68 130 68 C92 68 70 78 18 78 Z" fill="#FEE2E2"/>
      <!-- Véráramlás nyilak -->
      <path d="M44 60 L96 60" stroke="#B91C1C" stroke-width="2" stroke-dasharray="4 3"/>
      <polyline points="90,55 98,60 90,65" stroke="#B91C1C" stroke-width="2" stroke-linecap="round"/>
      <path d="M150 60 L220 60" stroke="#0D9488" stroke-width="2.5"/>
      <polyline points="212,54 222,60 212,66" stroke="#0D9488" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Tágító nyilak -->
      <path d="M196 46 L196 36 M192 40 L196 35 L200 40" stroke="#0F766E" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M196 74 L196 84 M192 80 L196 85 L200 80" stroke="#0F766E" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="106" y="14" width="48" height="20" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.4"/>
      <text x="130" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#92400E">ÉRTÁGULAT</text>
      <text x="58" y="106" text-anchor="middle" font-size="9.5" fill="#64748B">Magas ellenállás</text>
      <text x="200" y="108" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0F766E">Csökkenő RR</text>
    </svg>`,

  kidney: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Nefron / tubulus sematikus ábra -->
      <circle cx="48" cy="48" r="18" fill="#FDE68A" stroke="#1E293B" stroke-width="1.8"/>
      <circle cx="48" cy="48" r="10" fill="#FCA5A5" stroke="#B91C1C" stroke-width="1.2"/>
      <!-- Tubulus kacs -->
      <path d="M66 48 L96 48 C108 48 110 58 110 72 L110 96 C110 108 134 108 134 96 L134 42 C134 30 158 30 172 42 L194 42 L194 104" stroke="#0284C7" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="0.25"/>
      <path d="M66 48 L96 48 C108 48 110 58 110 72 L110 96 C110 108 134 108 134 96 L134 42 C134 30 158 30 172 42 L194 42 L194 104" stroke="#0369A1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Gátlási pontok -->
      <circle cx="134" cy="70" r="6" fill="#EF4444"/>
      <text x="134" y="73.5" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">×</text>
      <circle cx="164" cy="36" r="6" fill="#F59E0B"/>
      <text x="164" y="39.5" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">×</text>
      <circle cx="194" cy="64" r="6" fill="#10B981"/>
      <text x="194" y="67.5" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">×</text>
      <!-- Kiürülő víz + Na+ -->
      <text x="228" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#0284C7">Na⁺ ↑</text>
      <text x="228" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#0284C7">H₂O ↑</text>
      <text x="48" y="82" text-anchor="middle" font-size="9" fill="#64748B">Glomerulus</text>
      <text x="122" y="116" text-anchor="middle" font-size="9" fill="#64748B">Henle-kacs · Tubulus</text>
    </svg>`,

  blood: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Érpálya + fibrin + pajzs -->
      <rect x="16" y="24" width="228" height="72" rx="36" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="2"/>
      <!-- Vörösvértestek -->
      <ellipse cx="56" cy="56" rx="14" ry="9" fill="#EF4444" stroke="#991B1B" stroke-width="1.4"/>
      <ellipse cx="56" cy="56" rx="6" ry="3" fill="#FCA5A5"/>
      <ellipse cx="88" cy="72" rx="13" ry="8" fill="#EF4444" stroke="#991B1B" stroke-width="1.4"/>
      <!-- Alvadási kaszkád stop -->
      <rect x="116" y="42" width="52" height="34" rx="8" fill="#FFFFFF" stroke="#0F766E" stroke-width="2"/>
      <text x="142" y="57" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F766E">Xa / IIa</text>
      <text x="142" y="69" text-anchor="middle" font-size="8.5" font-weight="700" fill="#DC2626">GÁTLÁS</text>
      <!-- Fibrinháló szétesése -->
      <path d="M180 46 L216 74 M216 46 L180 74" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="204" cy="60" r="16" stroke="#0D9488" stroke-width="2" fill="#CCFBF1" opacity="0.7"/>
      <path d="M196 60 L202 66 L214 54" stroke="#0F766E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="130" y="112" text-anchor="middle" font-size="9.5" fill="#64748B">Thrombusképződés gátlása / rög oldása</text>
    </svg>`,

  lungs: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Légcső és hörgők -->
      <path d="M130 14 L130 44 M130 44 L98 66 M130 44 L162 66" stroke="#0284C7" stroke-width="7" stroke-linecap="round"/>
      <path d="M116 32 C84 36 66 58 66 84 C66 100 84 106 106 102 C116 100 120 82 120 50 Z" fill="#BAE6FD" stroke="#0369A1" stroke-width="1.8"/>
      <path d="M144 32 C176 36 194 58 194 84 C194 100 176 106 154 102 C144 100 140 82 140 50 Z" fill="#99F6E4" stroke="#0F766E" stroke-width="1.8"/>
      <!-- Levegő áramlás -->
      <path d="M32 62 L58 62 M52 57 L59 62 L52 67" stroke="#0284C7" stroke-width="2" stroke-linecap="round"/>
      <path d="M228 62 L202 62 M208 57 L201 62 L208 67" stroke="#0D9488" stroke-width="2" stroke-linecap="round"/>
      <rect x="86" y="70" width="88" height="22" rx="11" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.5"/>
      <text x="130" y="84.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369A1">β₂ ↑ · Hörgőtágulat</text>
    </svg>`,

  stomach: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Gyomor kontúr -->
      <path d="M98 16 C98 30 72 42 74 68 C76 96 108 106 138 96 C162 88 176 68 172 46 C168 28 144 30 132 42 C122 50 116 34 116 16" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Protonpumpa blokk -->
      <rect x="178" y="34" width="66" height="44" rx="10" fill="#FFFFFF" stroke="#D97706" stroke-width="1.6"/>
      <text x="211" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400E">H⁺ / K⁺</text>
      <text x="211" y="66" text-anchor="middle" font-size="9" font-weight="700" fill="#DC2626">SAV ↓ · VÉDELEM</text>
      <!-- Nyálkaréteg hullám -->
      <path d="M88 76 Q106 68 124 76 T160 74" stroke="#0D9488" stroke-width="2.6" stroke-linecap="round"/>
      <text x="42" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B45309">pH ↑</text>
      <path d="M42 78 L42 46 M37 52 L42 45 L47 52" stroke="#0D9488" stroke-width="2" stroke-linecap="round"/>
    </svg>`,

  brain: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Preszinaptikus -> szinaptikus rés -> posztszinaptikus -->
      <path d="M22 44 C56 44 74 28 96 34 C112 38 112 82 96 86 C74 92 56 76 22 76" fill="#E0E7FF" stroke="#4338CA" stroke-width="2"/>
      <!-- Vezikulák -->
      <circle cx="72" cy="52" r="7" fill="#818CF8"/>
      <circle cx="86" cy="64" r="7" fill="#818CF8"/>
      <circle cx="68" cy="70" r="6" fill="#A5B4FC"/>
      <!-- Transzmitter molekulák a résben -->
      <circle cx="122" cy="48" r="4" fill="#4F46E5"/>
      <circle cx="132" cy="60" r="4" fill="#4F46E5"/>
      <circle cx="124" cy="72" r="4" fill="#4F46E5"/>
      <!-- Posztszinaptikus membrán és receptorok -->
      <path d="M164 24 C146 38 146 82 164 96 L238 96 L238 24 Z" fill="#F3E8FF" stroke="#6D28D9" stroke-width="2"/>
      <path d="M148 44 L158 44 L158 54 L148 54" stroke="#6D28D9" stroke-width="2.4" fill="#FFFFFF"/>
      <path d="M148 66 L158 66 L158 76 L148 76" stroke="#6D28D9" stroke-width="2.4" fill="#FFFFFF"/>
      <text x="200" y="57" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5B21B6">KIR Receptor</text>
      <text x="200" y="71" text-anchor="middle" font-size="8.5" fill="#6B21A8">Jelátvitel szabályozás</text>
      <text x="130" y="112" text-anchor="middle" font-size="9" fill="#64748B">Szinaptikus transzmisszió modulálása</text>
    </svg>`,

  nerve: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Axon membrán + Na+ csatorna blokk -->
      <rect x="20" y="34" width="220" height="52" rx="12" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
      <!-- Ioncsatorna -->
      <rect x="114" y="24" width="32" height="22" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>
      <text x="130" y="39" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E293B">Na⁺</text>
      <!-- Stop jel -->
      <circle cx="130" cy="62" r="13" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
      <line x1="122" y1="54" x2="138" y2="70" stroke="#DC2626" stroke-width="2.2"/>
      <line x1="138" y1="54" x2="122" y2="70" stroke="#DC2626" stroke-width="2.2"/>
      <!-- Akciós potenciál elhal -->
      <polyline points="28,64 52,64 62,44 72,72 82,64 106,64" stroke="#4F46E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="154" y1="64" x2="230" y2="64" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="130" y="108" text-anchor="middle" font-size="9.5" fill="#64748B">Ingerületvezetés reverzíbilis gátlása</text>
    </svg>`,

  bacteria: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Baktérium kapszula -->
      <rect x="58" y="30" width="144" height="60" rx="30" fill="#CCFBF1" stroke="#0F766E" stroke-width="2.6" stroke-dasharray="14 6"/>
      <rect x="68" y="40" width="124" height="40" rx="20" fill="#FFFFFF" stroke="#14B8A6" stroke-width="1.5"/>
      <!-- DNS / Riboszóma célpont -->
      <path d="M90 60 Q106 46 122 60 T154 60" stroke="#0D9488" stroke-width="2.2" fill="none"/>
      <circle cx="168" cy="56" r="7" fill="#F59E0B"/>
      <circle cx="168" cy="66" r="5" fill="#FBBF24"/>
      <!-- Támadási villám -->
      <path d="M24 22 L48 44 M42 46 L50 46 L48 38" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M236 22 L212 44 M218 46 L210 46 L212 38" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round"/>
      <text x="130" y="110" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0F766E">Szelektív antibakteriális támadáspont</text>
    </svg>`,

  hormone: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Sejt + Sejtmag + DNS transzkripció -->
      <ellipse cx="144" cy="60" rx="84" ry="44" fill="#FDF2F8" stroke="#BE185D" stroke-width="1.8"/>
      <ellipse cx="158" cy="60" rx="44" ry="26" fill="#FCE7F3" stroke="#9D174D" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Hormon molekula belépése -->
      <polygon points="34,50 46,44 58,50 58,64 46,70 34,64" fill="#F59E0B" stroke="#92400E" stroke-width="1.5"/>
      <path d="M62 57 L110 57 M104 52 L112 57 L104 62" stroke="#BE185D" stroke-width="2" stroke-linecap="round"/>
      <!-- DNS szál -->
      <path d="M132 56 Q145 46 158 56 T184 56" stroke="#9D174D" stroke-width="2.2"/>
      <path d="M132 64 Q145 74 158 64 T184 64" stroke="#DB2777" stroke-width="2.2"/>
      <text x="158" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#9D174D">Sejtmag · Génátírás (mRNS)</text>
    </svg>`,

  pancreas: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Béta-sejt / Glükóz felvétel -->
      <rect x="24" y="24" width="84" height="72" rx="16" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
      <text x="66" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#92400E">β-sejt</text>
      <text x="66" y="64" text-anchor="middle" font-size="9" fill="#B45309">Inzulin ↑</text>
      <circle cx="66" cy="80" r="6" fill="#F59E0B"/>
      <!-- Nyíl célsejthez -->
      <path d="M114 60 L146 60 M140 55 L148 60 L140 65" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Izom / Máj glükóz felvétel -->
      <rect x="154" y="24" width="84" height="72" rx="16" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
      <text x="196" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#065F46">Célsejtek</text>
      <text x="196" y="65" text-anchor="middle" font-size="9" fill="#047857">Glükóz felvétel ↑</text>
      <text x="196" y="81" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0D9488">Vércukor ↓</text>
    </svg>`,

  eye: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Szemgolyó keresztmetszet -->
      <path d="M36 60 C72 22 188 22 224 60 C188 98 72 98 36 60 Z" fill="#F0F9FF" stroke="#0369A1" stroke-width="2.2"/>
      <circle cx="130" cy="60" r="24" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
      <circle cx="130" cy="60" r="11" fill="#0F172A"/>
      <circle cx="125" cy="55" r="3" fill="#FFFFFF"/>
      <!-- IOP csökkenés nyilak -->
      <text x="58" y="32" font-size="9.5" font-weight="700" fill="#0369A1">IOP ↓</text>
      <text x="184" y="32" font-size="9.5" font-weight="700" fill="#0F766E">Elfolyás ↑</text>
      <text x="130" y="111" text-anchor="middle" font-size="9" fill="#64748B">Csarnokvíz-termelés ↓ vagy elfolyás ↑</text>
    </svg>`,

  pain: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- COX / Prosztaglandin gátlás vagy Opioid receptor -->
      <rect x="20" y="28" width="84" height="32" rx="8" fill="#FCE7F3" stroke="#BE185D" stroke-width="1.6"/>
      <text x="62" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9D174D">Fájdalomjel</text>
      <path d="M108 44 L150 44" stroke="#BE185D" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="130" cy="44" r="11" fill="#DC2626"/>
      <text x="130" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">×</text>
      <rect x="156" y="28" width="84" height="32" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="1.6"/>
      <text x="198" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065F46">Gátolt válasz</text>
      <rect x="44" y="74" width="172" height="26" rx="13" fill="#FFF1F2" stroke="#FB7185" stroke-width="1.4"/>
      <text x="130" y="91" text-anchor="middle" font-size="9.5" font-weight="600" fill="#9F1239">Fájdalom ↓ · Láz ↓ · Gyulladás ↓</text>
    </svg>`,

  shield: `
    <svg viewBox="0 0 260 120" class="mech-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Pajzs / Antidotum / Sejtciklus -->
      <path d="M130 16 L176 32 L176 62 C176 86 154 100 130 108 C106 100 84 86 84 62 L84 32 Z" fill="#ECFDF5" stroke="#0F766E" stroke-width="2.4"/>
      <path d="M130 40 L130 78 M111 59 L149 59" stroke="#0D9488" stroke-width="6" stroke-linecap="round"/>
      <circle cx="48" cy="58" r="14" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.6"/>
      <text x="48" y="62" text-anchor="middle" font-size="9" font-weight="700" fill="#991B1B">TOX</text>
      <path d="M66 58 L80 58" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 3"/>
      <circle cx="212" cy="58" r="14" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.6"/>
      <text x="212" y="62" text-anchor="middle" font-size="9" font-weight="700" fill="#1E40AF">OK</text>
      <path d="M180 58 L194 58" stroke="#0D9488" stroke-width="2"/>
    </svg>`
};
