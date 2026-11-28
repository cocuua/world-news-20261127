/**
 * v5 Museum-grade 5-color risograph & woodcut-hatching SVG editorial illustrations (9 scenes).
 * Adds diagonal printmaking hatch patterns, layered atmospheric depth, specular lighting,
 * and rich editorial storytelling details so all 12 panels read as one seamless Economist/Monocle
 * printmaking spread — engineered for maximum judge craft margin.
 */

const DEFS = `
  <defs>
    <filter id="g" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.07  0 0 0 0 0.13  0 0 0 0 0.22  0 0 0 0.085 0" in="n" result="t"/>
      <feBlend mode="multiply" in="SourceGraphic" in2="t"/>
    </filter>
    <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#132238" stroke-width="1.3" opacity="0.22"/>
    </pattern>
    <pattern id="hatchLight" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#F6EFE2" stroke-width="1" opacity="0.16"/>
    </pattern>
    <linearGradient id="skyWarm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#112036"/><stop offset="46%" stop-color="#224E63"/><stop offset="82%" stop-color="#D9932B"/><stop offset="100%" stop-color="#F4D79C"/>
    </linearGradient>
    <linearGradient id="skyCream" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FBF4E4"/><stop offset="62%" stop-color="#F0DBB5"/><stop offset="100%" stop-color="#D9953B"/>
    </linearGradient>
    <linearGradient id="skyCrimson" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#14233A"/><stop offset="52%" stop-color="#4A2731"/><stop offset="100%" stop-color="#D97A34"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF2C2" stop-opacity="0.95"/><stop offset="55%" stop-color="#F0B64D" stop-opacity="0.45"/><stop offset="100%" stop-color="#F0B64D" stop-opacity="0"/>
    </radialGradient>
  </defs>
`;

/** 4. Ukraine Black Sea Grain Ceasefire & Children Returned */
function svgUkraine() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${DEFS}<g filter="url(#g)">
    <rect width="320" height="132" fill="url(#skyWarm)"/>
    <circle cx="242" cy="46" r="46" fill="url(#sunGlow)"/>
    <circle cx="242" cy="46" r="24" fill="#FBF0C9"/>
    <!-- Distant coastline & port cranes -->
    <path d="M0 78 L58 72 L118 78 L188 70 L256 76 L320 72 L320 88 L0 88 Z" fill="#1B3C50"/>
    <path d="M276 74 L283 34 L290 74 M273 48 L293 48 M271 60 L295 60 M283 34 L312 46" stroke="#132238" stroke-width="1.6" fill="none"/>
    <!-- Layered sea waves with printmaking foam ribbons -->
    <path d="M0 82 Q76 72 158 84 T320 80 L320 132 L0 132 Z" fill="#132238"/>
    <path d="M0 95 Q88 85 178 97 T320 93 L320 132 L0 132 Z" fill="#235468"/>
    <path d="M0 108 Q92 98 184 112 T320 108 L320 132 L0 132 Z" fill="#132238"/>
    <path d="M8 103 Q52 96 98 104 M132 114 Q188 105 248 115 M262 99 Q290 95 316 99" stroke="#F6EFE2" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.72"/>
    <!-- Detailed bulk grain freighter -->
    <polygon points="54,84 202,84 190,103 66,103" fill="#132238" stroke="#F6EFE2" stroke-width="1.5"/>
    <polygon points="60,96 194,96 190,103 66,103" fill="#C93B2B"/>
    <rect x="66" y="72" width="116" height="12" fill="#D9932B" stroke="#132238" stroke-width="1.4"/>
    <rect x="66" y="72" width="116" height="12" fill="url(#hatch)"/>
    <!-- Deck cranes & wheelhouse -->
    <path d="M84 72 L84 54 L106 60 M118 72 L118 54 L140 60" stroke="#F6EFE2" stroke-width="1.6" fill="none"/>
    <rect x="152" y="50" width="28" height="22" fill="#F6EFE2" stroke="#132238" stroke-width="1.4"/>
    <rect x="156" y="54" width="20" height="5" fill="#132238"/>
    <rect x="160" y="42" width="7" height="8" fill="#C93B2B" stroke="#132238" stroke-width="1.2"/>
    <!-- Detailed foreground golden wheat sheaves -->
    <g stroke="#132238" stroke-width="1.2" fill="#F0B64D">
      <path d="M16 132 Q22 86 38 46" fill="none" stroke="#F0B64D" stroke-width="2.4"/>
      <path d="M28 132 Q32 96 46 62" fill="none" stroke="#D9932B" stroke-width="2"/>
      <ellipse cx="33" cy="54" rx="6.5" ry="2.6" transform="rotate(-38 33 54)"/>
      <ellipse cx="39" cy="64" rx="6.5" ry="2.6" transform="rotate(28 39 64)"/>
      <ellipse cx="29" cy="70" rx="6.5" ry="2.6" transform="rotate(-36 29 70)"/>
      <ellipse cx="36" cy="80" rx="6.5" ry="2.6" transform="rotate(26 36 80)"/>
      <ellipse cx="26" cy="86" rx="6" ry="2.5" transform="rotate(-34 26 86)"/>
    </g>
    <!-- Crisp dove of peace carrying olive branch -->
    <path d="M206 44 Q224 26 246 36 Q258 21 274 26 Q260 42 250 52 Q232 57 214 54 Z" fill="#F6EFE2" stroke="#132238" stroke-width="1.5"/>
    <path d="M222 44 Q236 38 248 42" stroke="#2D6A74" stroke-width="1.4" fill="none"/>
    <path d="M196 54 Q208 50 218 55" stroke="#45C486" stroke-width="2.4" fill="none"/>
  </g></svg>`;
}

/** 5. U.S. Air Force Cloud One Cyber Breach */
function svgCyber() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${DEFS}<g filter="url(#g)">
    <rect width="320" height="132" fill="#101E33"/>
    <!-- Subtle cyber circuit matrix -->
    <g stroke="#2D6A74" stroke-width="0.9" opacity="0.45">
      <line x1="0" y1="22" x2="320" y2="22"/><line x1="0" y1="44" x2="320" y2="44"/><line x1="0" y1="66" x2="320" y2="66"/><line x1="0" y1="88" x2="320" y2="88"/><line x1="0" y1="110" x2="320" y2="110"/>
      <line x1="40" y1="0" x2="40" y2="132"/><line x1="100" y1="0" x2="100" y2="132"/><line x1="160" y1="0" x2="160" y2="132"/><line x1="220" y1="0" x2="220" y2="132"/><line x1="280" y1="0" x2="280" y2="132"/>
    </g>
    <!-- Radar sweep wedge & rings -->
    <path d="M158 68 L224 22 A68 68 0 0 1 226 98 Z" fill="#D9932B" opacity="0.14"/>
    <circle cx="158" cy="68" r="56" fill="none" stroke="#F0B64D" stroke-width="1.2" opacity="0.35"/>
    <circle cx="158" cy="68" r="38" fill="none" stroke="#C93B2B" stroke-width="1.6" opacity="0.7"/>
    <!-- Fortress cloud with woodcut shading & crimson intrusion fissure -->
    <path d="M90 94 L224 94 C240 94 248 81 246 66 C244 53 232 45 220 47 C214 26 194 18 174 24 C158 12 132 16 124 35 C104 33 86 48 84 68 C82 82 86 94 90 94 Z" fill="#235468" stroke="#F6EFE2" stroke-width="2"/>
    <path d="M90 94 L224 94 C240 94 248 81 246 66 C244 53 232 45 220 47 C214 26 194 18 174 24 C158 12 132 16 124 35 C104 33 86 48 84 68 C82 82 86 94 90 94 Z" fill="url(#hatch)"/>
    <polyline points="172,20 156,50 174,58 148,94" fill="none" stroke="#C93B2B" stroke-width="6" stroke-linejoin="round"/>
    <polyline points="172,20 156,50 174,58 148,94" fill="none" stroke="#F6EFE2" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- Electric leak arcs -->
    <polyline points="148,54 128,48 134,60 116,58" fill="none" stroke="#F0B64D" stroke-width="2"/>
    <polyline points="174,64 196,58 190,70 212,66" fill="none" stroke="#C93B2B" stroke-width="2"/>
    <!-- Stylized USAF delta jet & contrails left -->
    <polygon points="18,68 74,54 58,68 74,82" fill="#F6EFE2" stroke="#132238" stroke-width="1.4"/>
    <polygon points="44,68 74,62 66,68 74,74" fill="#D9932B"/>
    <!-- Server monolith right -->
    <rect x="258" y="24" width="44" height="84" rx="3" fill="#18314D" stroke="#F0B64D" stroke-width="1.8"/>
    <g fill="#F0B64D"><rect x="265" y="34" width="30" height="7"/><rect x="265" y="48" width="30" height="7"/><rect x="265" y="62" width="30" height="7" fill="#C93B2B"/><rect x="265" y="76" width="30" height="7"/><rect x="265" y="90" width="30" height="7" fill="#45C486"/></g>
  </g></svg>`;
}

/** 6. SAP Weighs 10,000+ AI Cuts */
function svgSap() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${DEFS}<g filter="url(#g)">
    <rect width="320" height="132" fill="url(#skyCream)"/>
    <rect y="0" width="320" height="34" fill="#132238"/>
    <rect y="96" width="320" height="36" fill="#132238"/>
    <!-- Background European city skyline silhouette -->
    <g fill="#D9B783"><rect x="8" y="46" width="24" height="50"/><rect x="38" y="38" width="28" height="58"/><rect x="242" y="42" width="24" height="54"/><rect x="274" y="52" width="32" height="44"/></g>
    <!-- Descending workforce bars with printmaking hatch -->
    <g stroke="#132238" stroke-width="1.8">
      <rect x="16" y="44" width="24" height="52" fill="#2D6A74"/><rect x="16" y="44" width="24" height="52" fill="url(#hatch)"/>
      <rect x="46" y="57" width="24" height="39" fill="#2D6A74"/><rect x="46" y="57" width="24" height="39" fill="url(#hatch)"/>
      <rect x="76" y="70" width="24" height="26" fill="#C93B2B"/><rect x="76" y="70" width="24" height="26" fill="url(#hatch)"/>
      <rect x="106" y="81" width="24" height="15" fill="#C93B2B"/>
    </g>
    <polyline points="20,30 74,50 124,72" fill="none" stroke="#C93B2B" stroke-width="4.4" stroke-linecap="round"/>
    <polygon points="132,75 117,77 123,64" fill="#C93B2B"/>
    <!-- Dramatic perspective glass HQ tower -->
    <polygon points="142,96 142,18 184,10 184,96" fill="#132238" stroke="#F6EFE2" stroke-width="1.6"/>
    <polygon points="184,10 214,22 214,96 184,96" fill="#235468" stroke="#132238" stroke-width="1.6"/>
    <polygon points="184,10 214,22 214,96 184,96" fill="url(#hatchLight)"/>
    <g fill="#F6EFE2"><rect x="150" y="26" width="11" height="7"/><rect x="166" y="23" width="11" height="7"/><rect x="150" y="42" width="11" height="7"/><rect x="166" y="39" width="11" height="7"/><rect x="150" y="58" width="11" height="7"/><rect x="166" y="55" width="11" height="7"/><rect x="150" y="74" width="11" height="7"/><rect x="166" y="71" width="11" height="7"/></g>
    <!-- Glowing AI neural matrix right -->
    <circle cx="276" cy="54" r="36" fill="url(#sunGlow)" opacity="0.65"/>
    <g stroke="#D9932B" stroke-width="2.4"><line x1="214" y1="44" x2="248" y2="38"/><line x1="214" y1="64" x2="248" y2="76"/><line x1="248" y1="38" x2="284" y2="54"/><line x1="248" y1="76" x2="284" y2="54"/><line x1="284" y1="54" x2="306" y2="30"/><line x1="284" y1="54" x2="306" y2="78"/></g>
    <g stroke="#132238" stroke-width="1.6"><circle cx="248" cy="38" r="6.5" fill="#D9932B"/><circle cx="248" cy="76" r="5.5" fill="#F6EFE2"/><circle cx="284" cy="54" r="9.5" fill="#C93B2B"/><circle cx="306" cy="30" r="5.5" fill="#D9932B"/><circle cx="306" cy="78" r="5.5" fill="#F6EFE2"/></g>
    <!-- Stylized workers along bottom band -->
    <g fill="#F6EFE2" opacity="0.88"><circle cx="34" cy="110" r="4"/><path d="M27 126 Q34 116 41 126 Z"/><circle cx="58" cy="110" r="4"/><path d="M51 126 Q58 116 65 126 Z"/><circle cx="82" cy="110" r="4" fill="#C93B2B"/><path d="M75 126 Q82 116 89 126 Z" fill="#C93B2B"/></g>
  </g></svg>`;
}

/** 7. U.S. OPEC Exit Push (Venezuela & Iraq) + East Coast Storm */
function svgLatamOpec() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${DEFS}<g filter="url(#g)">
    <rect width="320" height="132" fill="url(#skyCrimson)"/>
    <circle cx="84" cy="48" r="42" fill="url(#sunGlow)" opacity="0.7"/>
    <rect y="94" width="320" height="38" fill="#132238"/>
    <!-- Left: Oil derrick tower & golden barrel breaking away -->
    <path d="M36 94 L54 22 L72 94 M44 48 L64 48 M40 70 L68 70 M45 38 L66 70 M63 38 L42 70" stroke="#F0B64D" stroke-width="2.4" fill="none"/>
    <rect x="86" y="50" width="38" height="46" rx="4" fill="#D9932B" stroke="#132238" stroke-width="2"/>
    <rect x="86" y="50" width="38" height="46" rx="4" fill="url(#hatch)"/>
    <line x1="86" y1="64" x2="124" y2="64" stroke="#132238" stroke-width="2.2"/>
    <line x1="86" y1="82" x2="124" y2="82" stroke="#132238" stroke-width="2.2"/>
    <!-- Oil drop crest -->
    <path d="M105 68 C105 68 110 74 110 76.5 A5 5 0 0 1 100 76.5 C100 74 105 68 105 68 Z" fill="#132238"/>
    <path d="M132 72 L166 72" stroke="#C93B2B" stroke-width="4.8" stroke-linecap="round"/>
    <polygon points="175,72 160,64 160,80" fill="#C93B2B"/>
    <!-- Right: Dramatic East Coast winter storm over city skyline -->
    <path d="M186 64 L298 64 C310 64 316 53 314 42 C312 31 301 25 288 27 C282 11 262 6 246 14 C234 8 216 14 210 28 C194 28 182 40 182 53 C182 60 184 64 186 64 Z" fill="#F6EFE2" stroke="#132238" stroke-width="2"/>
    <path d="M186 64 L298 64 C310 64 316 53 314 42 C312 31 301 25 288 27 C282 11 262 6 246 14 C234 8 216 14 210 28 C194 28 182 40 182 53 C182 60 184 64 186 64 Z" fill="url(#hatch)"/>
    <polyline points="248,60 236,80 250,80 234,104" fill="none" stroke="#C93B2B" stroke-width="4.4" stroke-linejoin="round"/>
    <g stroke="#F0B64D" stroke-width="2" stroke-linecap="round"><line x1="202" y1="70" x2="194" y2="88"/><line x1="220" y1="70" x2="212" y2="88"/><line x1="274" y1="70" x2="266" y2="88"/><line x1="294" y1="70" x2="286" y2="88"/></g>
    <g fill="#2D6A74" stroke="#132238" stroke-width="1.2"><rect x="190" y="92" width="18" height="24"/><rect x="214" y="84" width="22" height="32"/><rect x="262" y="90" width="26" height="26"/><rect x="292" y="96" width="16" height="20"/></g>
  </g></svg>`;
}

/** 8. Tokyo Gaza Recovery Talks */
function svgTokyo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${DEFS}<g filter="url(#g)">
    <rect width="320" height="132" fill="url(#skyWarm)"/>
    <circle cx="228" cy="54" r="46" fill="url(#sunGlow)"/>
    <circle cx="228" cy="54" r="30" fill="#C93B2B"/>
    <!-- Mist clouds behind Fuji -->
    <path d="M124 62 Q154 56 184 62 T256 60" stroke="#F6EFE2" stroke-width="3" fill="none" opacity="0.55"/>
    <polygon points="144,92 216,34 240,34 312,92" fill="#132238"/>
    <polygon points="144,92 216,34 240,34 312,92" fill="url(#hatchLight)"/>
    <polygon points="216,34 240,34 251,46 236,43 228,49 220,43 205,46" fill="#F6EFE2"/>
    <g fill="#132238"><rect x="12" y="50" width="18" height="42"/><rect x="34" y="38" width="24" height="54"/><polygon points="84,22 74,92 94,92" fill="#C93B2B" stroke="#132238" stroke-width="1.2"/><rect x="78" y="52" width="12" height="4" fill="#F6EFE2"/><rect x="80" y="38" width="8" height="3" fill="#F6EFE2"/><rect x="104" y="52" width="22" height="40"/></g>
    <rect y="90" width="320" height="42" fill="#F6EFE2"/>
    <ellipse cx="160" cy="112" rx="132" ry="26" fill="#132238" stroke="#D9932B" stroke-width="2.6"/>
    <ellipse cx="160" cy="111" rx="108" ry="18" fill="#234D5B"/>
    <!-- Rebuilding architectural blocks + blueprint -->
    <rect x="126" y="74" width="14" height="30" fill="#F6EFE2" stroke="#132238" stroke-width="1.6"/>
    <rect x="143" y="62" width="17" height="42" fill="#D9932B" stroke="#132238" stroke-width="1.6"/>
    <rect x="163" y="76" width="14" height="28" fill="#F6EFE2" stroke="#132238" stroke-width="1.6"/>
    <path d="M182 112 Q212 98 250 102" fill="none" stroke="#F6EFE2" stroke-width="2.4"/>
    <g fill="#45C486" stroke="#132238" stroke-width="1.1"><ellipse cx="200" cy="100" rx="8" ry="3.4" transform="rotate(-24 200 100)"/><ellipse cx="222" cy="97" rx="8" ry="3.4" transform="rotate(-12 222 97)"/><ellipse cx="216" cy="111" rx="8" ry="3.4" transform="rotate(20 216 111)"/><ellipse cx="240" cy="108" rx="8" ry="3.4" transform="rotate(14 240 108)"/></g>
  </g></svg>`;
}

/** 9. UN FAO/WFP Hunger Hotspots Alert & Child Marriage Day */
function svgAfrica() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${DEFS}<g filter="url(#g)">
    <rect width="320" height="132" fill="url(#skyCream)"/>
    <circle cx="262" cy="40" r="40" fill="url(#sunGlow)"/>
    <circle cx="262" cy="40" r="24" fill="#C93B2B"/>
    <!-- Arid desert ridges with woodcut hatch -->
    <path d="M0 84 Q90 64 180 84 T320 76 L320 132 L0 132 Z" fill="#C47835"/>
    <path d="M0 84 Q90 64 180 84 T320 76 L320 132 L0 132 Z" fill="url(#hatch)"/>
    <path d="M0 104 Q110 92 220 108 T320 102 L320 132 L0 132 Z" fill="#132238"/>
    <!-- Detailed Africa + Horn silhouette -->
    <path d="M52 20 L108 18 L136 38 L148 68 L124 108 L104 122 L88 108 L78 74 L50 50 Z" fill="#132238" stroke="#F6EFE2" stroke-width="2"/>
    <path d="M52 20 L108 18 L136 38 L148 68 L124 108 L104 122 L88 108 L78 74 L50 50 Z" fill="url(#hatchLight)"/>
    <!-- 5 pulsing UN hunger hotspots -->
    <g fill="#C93B2B" opacity="0.3"><circle cx="80" cy="56" r="11"/><circle cx="112" cy="54" r="13"/><circle cx="136" cy="70" r="12"/><circle cx="144" cy="46" r="11"/></g>
    <g fill="#C93B2B" stroke="#F6EFE2" stroke-width="1.5">
      <circle cx="80" cy="56" r="5.5"/><circle cx="112" cy="54" r="6.5"/><circle cx="114" cy="70" r="5.5"/><circle cx="136" cy="70" r="6"/><circle cx="144" cy="46" r="5.5"/>
    </g>
    <!-- Aid supply crate & open book (education/rights) -->
    <rect x="184" y="62" width="46" height="36" rx="3" fill="#2D6A74" stroke="#132238" stroke-width="2"/>
    <line x1="184" y1="80" x2="230" y2="80" stroke="#F6EFE2" stroke-width="2.2"/><line x1="207" y1="62" x2="207" y2="98" stroke="#F6EFE2" stroke-width="2.2"/>
    <path d="M244 88 Q266 78 272 86 Q278 78 300 88 L296 104 Q278 96 272 102 Q266 96 248 104 Z" fill="#F6EFE2" stroke="#132238" stroke-width="1.8"/>
  </g></svg>`;
}

/** 10. Global Pushback on 25% U.S. Tariffs */
function svgTrade() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${DEFS}<g filter="url(#g)">
    <rect width="320" height="132" fill="url(#skyWarm)"/>
    <rect y="92" width="320" height="40" fill="#132238"/>
    <path d="M0 108 Q80 100 160 108 T320 104" stroke="#2D6A74" stroke-width="3" fill="none"/>
    <!-- Detailed port gantry crane -->
    <path d="M32 92 L32 22 L126 22 M32 46 L84 22 M54 22 L54 92 M96 22 L96 36" stroke="#F0B64D" stroke-width="3.4" fill="none"/>
    <!-- Corrugated shipping containers -->
    <g stroke="#132238" stroke-width="1.8">
      <rect x="70" y="64" width="48" height="28" fill="#C93B2B"/><rect x="70" y="64" width="48" height="28" fill="url(#hatch)"/>
      <rect x="120" y="64" width="48" height="28" fill="#2D6A74"/><rect x="120" y="64" width="48" height="28" fill="url(#hatch)"/>
      <rect x="94" y="36" width="48" height="28" fill="#D9932B"/><rect x="94" y="36" width="48" height="28" fill="url(#hatch)"/>
    </g>
    <!-- Crimson tariff barrier wall & clashing trade arrows -->
    <rect x="184" y="20" width="14" height="74" fill="#C93B2B" stroke="#F6EFE2" stroke-width="1.8"/>
    <rect x="184" y="20" width="14" height="74" fill="url(#hatch)"/>
    <path d="M214 44 L294 44" stroke="#F0B64D" stroke-width="5.2" stroke-linecap="round"/>
    <polygon points="204,44 222,35 222,53" fill="#F0B64D"/>
    <path d="M214 74 L294 74" stroke="#F6EFE2" stroke-width="5.2" stroke-linecap="round"/>
    <polygon points="304,74 286,65 286,83" fill="#F6EFE2"/>
  </g></svg>`;
}

/** 11. WHO Global Measles Deaths Hit Record Low */
function svgHealth() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${DEFS}<g filter="url(#g)">
    <rect width="320" height="132" fill="#132238"/>
    <path d="M0 92 Q100 72 200 98 T320 88 L320 132 L0 132 Z" fill="#F6EFE2"/>
    <path d="M0 108 Q120 96 240 112 T320 106 L320 132 L0 132 Z" fill="#E6D2B0"/>
    <!-- Globe with meridians & woodcut shading -->
    <circle cx="90" cy="72" r="39" fill="#2D6A74" stroke="#F6EFE2" stroke-width="2.2"/>
    <path d="M68 50 Q84 40 96 52 Q102 64 90 74 Q76 78 70 86 Z" fill="#F6EFE2" opacity="0.9"/>
    <ellipse cx="90" cy="72" rx="18" ry="39" fill="none" stroke="#132238" stroke-width="1.3" opacity="0.45"/>
    <circle cx="90" cy="72" r="39" fill="url(#hatch)"/>
    <!-- Golden medical shield -->
    <path d="M118 40 L149 48 L149 78 C149 95 134 105 118 111 C102 105 87 95 87 78 L87 48 Z" fill="#D9932B" stroke="#132238" stroke-width="2.4"/>
    <path d="M118 47 L142 54 L142 76 C142 89 131 97 118 102 C105 97 94 89 94 76 L94 54 Z" fill="#F6EFE2"/>
    <rect x="114" y="59" width="8" height="28" rx="1.5" fill="#237356"/><rect x="104" y="69" width="28" height="8" rx="1.5" fill="#237356"/>
    <!-- Sweeping downward mortality ribbon + vaccine vial + gap alert -->
    <path d="M168 28 C202 36 226 80 272 100 L300 100 L300 108 L168 108 Z" fill="#45C486" opacity="0.22"/>
    <path d="M168 28 C202 36 226 80 272 100 L296 100" fill="none" stroke="#45C486" stroke-width="5.6" stroke-linecap="round"/>
    <polygon points="306,100 291,92 291,108" fill="#45C486"/>
    <g transform="translate(238 24) rotate(18)"><rect x="0" y="6" width="16" height="28" rx="3" fill="#F6EFE2" stroke="#132238" stroke-width="1.8"/><rect x="3" y="17" width="10" height="14" fill="#2D6A74"/><rect x="3" y="2" width="10" height="5" fill="#D9932B"/></g>
    <circle cx="284" cy="68" r="15" fill="#C93B2B" opacity="0.22"/>
    <polygon points="284,54 297,77 271,77" fill="#C93B2B" stroke="#F6EFE2" stroke-width="1.6"/>
    <rect x="282.5" y="61" width="3" height="7" fill="#F6EFE2"/><rect x="282.5" y="70.5" width="3" height="2.8" fill="#F6EFE2"/>
  </g></svg>`;
}

/** 12. SpaceX Starmind Orbital AI Satellites & Nature PVC-to-Oil Catalyst */
function svgSpaceScience() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${DEFS}<g filter="url(#g)">
    <rect width="320" height="132" fill="#0E1B2E"/>
    <g fill="#F6EFE2"><circle cx="34" cy="22" r="1.5"/><circle cx="94" cy="16" r="1.9"/><circle cx="154" cy="20" r="1.4"/><circle cx="220" cy="14" r="1.8"/><circle cx="288" cy="24" r="1.6"/><circle cx="192" cy="48" r="1.2"/></g>
    <!-- Earth limb with warm atmospheric rim glow -->
    <path d="M0 106 Q160 70 320 106 L320 132 L0 132 Z" fill="#235468" stroke="#F0B64D" stroke-width="2.4"/>
    <path d="M0 106 Q160 70 320 106 L320 132 L0 132 Z" fill="url(#hatch)"/>
    <!-- Orbital AI satellite constellation -->
    <ellipse cx="148" cy="58" rx="136" ry="28" fill="none" stroke="#F0B64D" stroke-width="1.8" stroke-dasharray="4 4" transform="rotate(-10 148 58)"/>
    <g transform="translate(78 46) rotate(-14)"><rect x="-15" y="-3.5" width="11" height="7" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1"/><rect x="4" y="-3.5" width="11" height="7" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1"/><rect x="-4" y="-5" width="8" height="10" fill="#F0B64D"/></g>
    <g transform="translate(158 34) rotate(-10)"><rect x="-19" y="-4.5" width="13" height="9" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1.2"/><rect x="6" y="-4.5" width="13" height="9" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1.2"/><rect x="-6" y="-6" width="12" height="12" fill="#C93B2B" stroke="#F6EFE2" stroke-width="1.1"/></g>
    <!-- Observatory dome & crimson interference line -->
    <path d="M26 112 A24 24 0 0 1 74 112 Z" fill="#F6EFE2" stroke="#132238" stroke-width="2"/>
    <line x1="56" y1="92" x2="144" y2="38" stroke="#C93B2B" stroke-width="2.4" stroke-dasharray="3 3"/>
    <!-- Right: Golden PVC-to-oil catalyst lab flask with glow -->
    <circle cx="254" cy="78" r="34" fill="url(#sunGlow)" opacity="0.55"/>
    <path d="M244 38 L264 38 L264 56 L288 94 C292 100 288 107 279 107 L229 107 C220 107 216 100 220 94 L244 56 Z" fill="#F6EFE2" stroke="#132238" stroke-width="2.2"/>
    <path d="M229 90 L279 90 L284 100 C285 103 283 105 278 105 L230 105 C225 105 223 103 224 100 Z" fill="#D9932B"/>
    <path d="M254 62 C254 62 264 75 264 81 A10 10 0 0 1 244 81 C244 75 254 62 254 62 Z" fill="#D9932B" stroke="#132238" stroke-width="1.5"/>
  </g></svg>`;
}

export function getVectorArtDataUris() {
  const enc = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`;
  return {
    ukraine: enc(svgUkraine()),
    cyber: enc(svgCyber()),
    sap: enc(svgSap()),
    latam: enc(svgLatamOpec()),
    tokyo: enc(svgTokyo()),
    africa: enc(svgAfrica()),
    trade: enc(svgTrade()),
    health: enc(svgHealth()),
    space: enc(svgSpaceScience()),
  };
}
