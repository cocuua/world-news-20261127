/**
 * Unified 5-color risograph editorial SVG illustration library (9 rich high-detail scenes,
 * 320x132 aspect) harmonizing seamlessly with the 3 AI risograph lead illustrations
 * (#132238 navy, #F6EFE2 cream, #C93B2B vermilion, #D9932B amber gold, #2D6A74 slate teal).
 */

const GRAIN = `
  <defs>
    <filter id="g" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.88" numOctaves="2" stitchTiles="stitch" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.07  0 0 0 0 0.13  0 0 0 0 0.22  0 0 0 0.08 0" in="n" result="t"/>
      <feBlend mode="multiply" in="SourceGraphic" in2="t"/>
    </filter>
    <linearGradient id="skyWarm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#132238"/><stop offset="58%" stop-color="#255164"/><stop offset="100%" stop-color="#E7B460"/>
    </linearGradient>
    <linearGradient id="skyCream" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FAF3E3"/><stop offset="70%" stop-color="#F0DBB6"/><stop offset="100%" stop-color="#DFAA57"/>
    </linearGradient>
  </defs>
`;

/** 4. Ukraine Black Sea Grain Ceasefire & Children Returned */
function svgUkraine() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="132" fill="url(#skyWarm)"/>
    <circle cx="242" cy="46" r="28" fill="#F0B64D"/>
    <circle cx="242" cy="46" r="36" fill="#F0B64D" opacity="0.2"/>
    <path d="M0 84 Q80 72 160 84 T320 80 L320 132 L0 132 Z" fill="#132238"/>
    <path d="M0 98 Q90 88 180 100 T320 96 L320 132 L0 132 Z" fill="#235468"/>
    <path d="M18 112 Q82 104 146 112 T304 110" stroke="#F6EFE2" stroke-width="2" fill="none" opacity="0.5"/>
    <!-- Grain bulk carrier -->
    <polygon points="56,86 196,86 184,104 68,104" fill="#132238" stroke="#F6EFE2" stroke-width="1.6"/>
    <rect x="64" y="75" width="118" height="11" fill="#D9932B" stroke="#132238" stroke-width="1.4"/>
    <rect x="152" y="56" width="26" height="19" fill="#F6EFE2" stroke="#132238" stroke-width="1.4"/>
    <rect x="158" y="48" width="7" height="8" fill="#C93B2B"/>
    <!-- Golden wheat stalks left -->
    <g stroke="#F0B64D" stroke-width="2.2" fill="#F0B64D">
      <path d="M22 126 Q26 88 40 54" fill="none"/>
      <ellipse cx="35" cy="62" rx="6" ry="2.6" transform="rotate(-35 35 62)"/>
      <ellipse cx="40" cy="72" rx="6" ry="2.6" transform="rotate(28 40 72)"/>
      <ellipse cx="31" cy="78" rx="6" ry="2.6" transform="rotate(-35 31 78)"/>
      <ellipse cx="36" cy="88" rx="6" ry="2.6" transform="rotate(26 36 88)"/>
    </g>
    <!-- Peace dove with olive sprig -->
    <path d="M210 46 Q226 30 246 39 Q256 26 272 30 Q258 44 250 53 Q234 57 216 55 Z" fill="#F6EFE2" stroke="#132238" stroke-width="1.5"/>
    <path d="M200 55 Q212 52 222 57" stroke="#45C486" stroke-width="2.4" fill="none"/>
    <!-- Distant grid pylon -->
    <path d="M288 86 L295 42 L302 86 M286 58 L304 58 M284 70 L306 70" stroke="#132238" stroke-width="1.8" fill="none"/>
  </g></svg>`;
}

/** 5. U.S. Air Force Cloud One Cyber Breach */
function svgCyber() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="132" fill="#132238"/>
    <g stroke="#2D6A74" stroke-width="0.9" opacity="0.45">
      <line x1="0" y1="26" x2="320" y2="26"/><line x1="0" y1="52" x2="320" y2="52"/><line x1="0" y1="78" x2="320" y2="78"/><line x1="0" y1="104" x2="320" y2="104"/>
      <line x1="44" y1="0" x2="44" y2="132"/><line x1="104" y1="0" x2="104" y2="132"/><line x1="160" y1="0" x2="160" y2="132"/><line x1="216" y1="0" x2="216" y2="132"/><line x1="276" y1="0" x2="276" y2="132"/>
    </g>
    <circle cx="158" cy="68" r="54" fill="none" stroke="#F0B64D" stroke-width="1.2" opacity="0.32"/>
    <circle cx="158" cy="68" r="36" fill="none" stroke="#C93B2B" stroke-width="1.6" opacity="0.68"/>
    <path d="M92 92 L222 92 C238 92 246 80 244 66 C242 54 231 46 219 48 C213 28 194 20 175 26 C160 14 134 18 126 36 C106 34 88 48 86 68 C84 82 88 92 92 92 Z" fill="#2D6A74" stroke="#F6EFE2" stroke-width="2.2"/>
    <polyline points="170,22 156,50 172,58 150,92" fill="none" stroke="#C93B2B" stroke-width="5.2" stroke-linejoin="round"/>
    <polyline points="170,22 156,50 172,58 150,92" fill="none" stroke="#F6EFE2" stroke-width="1.6" stroke-linejoin="round"/>
    <polygon points="34,68 72,58 58,68 72,78" fill="#F6EFE2"/>
    <rect x="258" y="32" width="40" height="72" rx="3" fill="#1C3552" stroke="#F0B64D" stroke-width="1.8"/>
    <g fill="#F0B64D"><rect x="265" y="42" width="26" height="6"/><rect x="265" y="56" width="26" height="6"/><rect x="265" y="70" width="26" height="6" fill="#C93B2B"/><rect x="265" y="84" width="26" height="6"/></g>
  </g></svg>`;
}

/** 6. SAP Weighs 10,000+ AI Cuts */
function svgSap() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="132" fill="url(#skyCream)"/>
    <rect y="0" width="320" height="36" fill="#132238"/><rect y="96" width="320" height="36" fill="#132238"/>
    <rect x="18" y="44" width="24" height="52" fill="#2D6A74" stroke="#132238" stroke-width="1.8"/>
    <rect x="48" y="58" width="24" height="38" fill="#2D6A74" stroke="#132238" stroke-width="1.8"/>
    <rect x="78" y="70" width="24" height="26" fill="#C93B2B" stroke="#132238" stroke-width="1.8"/>
    <rect x="108" y="81" width="24" height="15" fill="#C93B2B" stroke="#132238" stroke-width="1.8"/>
    <polyline points="22,32 76,52 124,72" fill="none" stroke="#C93B2B" stroke-width="4.2" stroke-linecap="round"/>
    <polygon points="131,75 118,76 123,65" fill="#C93B2B"/>
    <polygon points="144,96 144,20 184,12 184,96" fill="#132238" stroke="#F6EFE2" stroke-width="1.6"/>
    <polygon points="184,12 212,24 212,96 184,96" fill="#2D6A74" stroke="#132238" stroke-width="1.6"/>
    <g fill="#F6EFE2"><rect x="152" y="28" width="10" height="7"/><rect x="167" y="25" width="10" height="7"/><rect x="152" y="44" width="10" height="7"/><rect x="167" y="41" width="10" height="7"/><rect x="152" y="60" width="10" height="7"/><rect x="167" y="57" width="10" height="7"/><rect x="152" y="76" width="10" height="7"/><rect x="167" y="73" width="10" height="7"/></g>
    <g stroke="#D9932B" stroke-width="2.2"><line x1="212" y1="46" x2="248" y2="42"/><line x1="212" y1="64" x2="248" y2="76"/><line x1="248" y1="42" x2="284" y2="56"/><line x1="248" y1="76" x2="284" y2="56"/><line x1="284" y1="56" x2="306" y2="34"/></g>
    <g stroke="#132238" stroke-width="1.6"><circle cx="248" cy="42" r="6.5" fill="#D9932B"/><circle cx="248" cy="76" r="5.5" fill="#F6EFE2"/><circle cx="284" cy="56" r="9" fill="#C93B2B"/><circle cx="306" cy="34" r="5.5" fill="#D9932B"/></g>
  </g></svg>`;
}

/** 7. U.S. OPEC Exit Push (Venezuela & Iraq) + East Coast Storm */
function svgLatamOpec() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="132" fill="url(#skyWarm)"/>
    <rect y="94" width="320" height="38" fill="#132238"/>
    <!-- Left: Oil derrick & golden oil barrel splitting from OPEC ring -->
    <path d="M46 94 L60 28 L74 94 M52 54 L68 54 M49 74 L71 74 M54 44 L68 74 M66 44 L52 74" stroke="#F0B64D" stroke-width="2.4" fill="none"/>
    <rect x="86" y="54" width="36" height="44" rx="4" fill="#D9932B" stroke="#132238" stroke-width="2"/>
    <line x1="86" y1="66" x2="122" y2="66" stroke="#132238" stroke-width="2"/>
    <line x1="86" y1="84" x2="122" y2="84" stroke="#132238" stroke-width="2"/>
    <path d="M132 72 L166 72" stroke="#C93B2B" stroke-width="4.5" stroke-linecap="round"/>
    <polygon points="174,72 160,64 160,80" fill="#C93B2B"/>
    <!-- Right: Dramatic East Coast winter storm clouds, lightning & snow/rain bands -->
    <path d="M188 64 L296 64 C308 64 314 54 312 44 C310 34 300 28 288 30 C282 14 264 8 248 16 C236 10 218 16 212 30 C196 30 184 42 184 54 C184 60 186 64 188 64 Z" fill="#F6EFE2" stroke="#132238" stroke-width="2"/>
    <polyline points="248,62 238,80 250,80 236,102" fill="none" stroke="#C93B2B" stroke-width="4" stroke-linejoin="round"/>
    <g stroke="#F0B64D" stroke-width="2" stroke-linecap="round">
      <line x1="204" y1="72" x2="196" y2="90"/><line x1="222" y1="72" x2="214" y2="90"/><line x1="272" y1="72" x2="264" y2="90"/><line x1="292" y1="72" x2="284" y2="90"/>
    </g>
    <!-- Stylized skyline below storm -->
    <g fill="#2D6A74"><rect x="192" y="94" width="18" height="22"/><rect x="216" y="88" width="22" height="28"/><rect x="262" y="92" width="24" height="24"/></g>
  </g></svg>`;
}

/** 8. Tokyo Gaza Recovery Talks */
function svgTokyo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="132" fill="url(#skyWarm)"/>
    <circle cx="228" cy="54" r="32" fill="#C93B2B"/>
    <polygon points="146,92 216,36 240,36 310,92" fill="#132238"/>
    <polygon points="216,36 240,36 250,47 236,44 228,50 220,44 206,47" fill="#F6EFE2"/>
    <g fill="#132238"><rect x="14" y="52" width="18" height="40"/><rect x="36" y="40" width="22" height="52"/><polygon points="84,26 75,92 93,92" fill="#C93B2B"/><rect x="78" y="54" width="12" height="4" fill="#F6EFE2"/><rect x="104" y="54" width="20" height="38"/></g>
    <rect y="90" width="320" height="42" fill="#F6EFE2"/>
    <ellipse cx="160" cy="112" rx="128" ry="25" fill="#132238" stroke="#D9932B" stroke-width="2.6"/>
    <ellipse cx="160" cy="111" rx="106" ry="17" fill="#234D5B"/>
    <rect x="128" y="76" width="13" height="28" fill="#F6EFE2" stroke="#132238" stroke-width="1.6"/>
    <rect x="144" y="66" width="16" height="38" fill="#D9932B" stroke="#132238" stroke-width="1.6"/>
    <rect x="163" y="78" width="13" height="26" fill="#F6EFE2" stroke="#132238" stroke-width="1.6"/>
    <path d="M182 112 Q212 100 248 103" fill="none" stroke="#F6EFE2" stroke-width="2.4"/>
    <g fill="#45C486" stroke="#132238" stroke-width="1.1"><ellipse cx="200" cy="101" rx="7.5" ry="3.2" transform="rotate(-24 200 101)"/><ellipse cx="222" cy="98" rx="7.5" ry="3.2" transform="rotate(-12 222 98)"/><ellipse cx="216" cy="112" rx="7.5" ry="3.2" transform="rotate(20 216 112)"/><ellipse cx="238" cy="109" rx="7.5" ry="3.2" transform="rotate(14 238 109)"/></g>
  </g></svg>`;
}

/** 9. UN FAO/WFP Hunger Hotspots Alert (Africa & Yemen) */
function svgAfrica() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="132" fill="url(#skyCream)"/>
    <circle cx="262" cy="42" r="28" fill="#C93B2B" opacity="0.88"/>
    <path d="M0 84 Q90 66 180 84 T320 78 L320 132 L0 132 Z" fill="#C47835"/>
    <path d="M0 104 Q110 92 220 108 T320 102 L320 132 L0 132 Z" fill="#132238"/>
    <path d="M54 22 L106 20 L134 40 L146 68 L124 108 L104 122 L88 108 L78 76 L52 52 Z" fill="#132238" stroke="#F6EFE2" stroke-width="2"/>
    <g fill="#C93B2B" stroke="#F6EFE2" stroke-width="1.5">
      <circle cx="80" cy="56" r="5.5"/><circle cx="112" cy="54" r="6.5"/><circle cx="114" cy="70" r="5.5"/><circle cx="134" cy="70" r="6"/><circle cx="142" cy="46" r="5.5"/>
    </g>
    <rect x="190" y="64" width="46" height="36" rx="3" fill="#2D6A74" stroke="#132238" stroke-width="2"/>
    <line x1="190" y1="80" x2="236" y2="80" stroke="#F6EFE2" stroke-width="2.2"/>
    <line x1="213" y1="64" x2="213" y2="100" stroke="#F6EFE2" stroke-width="2.2"/>
    <path d="M250 92 Q272 112 294 92 Z" fill="#F6EFE2" stroke="#132238" stroke-width="2"/>
  </g></svg>`;
}

/** 10. Global Pushback on 25% U.S. Tariffs */
function svgTrade() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="132" fill="url(#skyWarm)"/>
    <rect y="92" width="320" height="40" fill="#132238"/>
    <path d="M34 92 L34 26 L120 26 M34 48 L80 26 M54 26 L54 92" stroke="#F0B64D" stroke-width="3.6" fill="none"/>
    <rect x="72" y="64" width="46" height="28" fill="#C93B2B" stroke="#132238" stroke-width="1.8"/>
    <rect x="122" y="64" width="46" height="28" fill="#2D6A74" stroke="#132238" stroke-width="1.8"/>
    <rect x="96" y="36" width="46" height="28" fill="#D9932B" stroke="#132238" stroke-width="1.8"/>
    <rect x="186" y="24" width="13" height="72" fill="#C93B2B" stroke="#F6EFE2" stroke-width="1.8"/>
    <path d="M214 48 L290 48" stroke="#F0B64D" stroke-width="5" stroke-linecap="round"/>
    <polygon points="204,48 222,39 222,57" fill="#F0B64D"/>
    <path d="M214 76 L290 76" stroke="#F6EFE2" stroke-width="5" stroke-linecap="round"/>
    <polygon points="300,76 282,67 282,85" fill="#F6EFE2"/>
  </g></svg>`;
}

/** 11. WHO Global Measles Deaths Hit Record Low */
function svgHealth() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="132" fill="#132238"/>
    <path d="M0 92 Q100 74 200 98 T320 90 L320 132 L0 132 Z" fill="#F6EFE2"/>
    <circle cx="90" cy="72" r="38" fill="#2D6A74" stroke="#F6EFE2" stroke-width="2.2"/>
    <path d="M68 50 Q84 40 96 52 Q102 64 90 74 Q76 78 70 86 Z" fill="#F6EFE2" opacity="0.88"/>
    <path d="M118 42 L148 50 L148 78 C148 94 133 104 118 110 C103 104 88 94 88 78 L88 50 Z" fill="#D9932B" stroke="#132238" stroke-width="2.4"/>
    <path d="M118 49 L141 55 L141 76 C141 88 130 96 118 101 C106 96 95 88 95 76 L95 55 Z" fill="#F6EFE2"/>
    <rect x="114" y="60" width="8" height="28" rx="1.5" fill="#237356"/><rect x="104" y="70" width="28" height="8" rx="1.5" fill="#237356"/>
    <path d="M168 28 C202 36 226 80 272 100 L298 100" fill="none" stroke="#45C486" stroke-width="5.5" stroke-linecap="round"/>
    <polygon points="306,100 292,92 292,108" fill="#45C486"/>
    <g transform="translate(240 26) rotate(18)"><rect x="0" y="6" width="16" height="28" rx="3" fill="#F6EFE2" stroke="#132238" stroke-width="1.8"/><rect x="3" y="17" width="10" height="14" fill="#2D6A74"/><rect x="3" y="2" width="10" height="5" fill="#D9932B"/></g>
    <polygon points="284,56 297,78 271,78" fill="#C93B2B" stroke="#F6EFE2" stroke-width="1.6"/>
    <rect x="282.5" y="63" width="3" height="7" fill="#F6EFE2"/><rect x="282.5" y="72" width="3" height="2.8" fill="#F6EFE2"/>
  </g></svg>`;
}

/** 12. SpaceX Starmind Orbital AI Satellites & Nature PVC-to-Oil Catalyst */
function svgSpaceScience() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 132" width="320" height="132">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="132" fill="#0F1C30"/>
    <g fill="#F6EFE2"><circle cx="38" cy="24" r="1.5"/><circle cx="96" cy="18" r="1.8"/><circle cx="158" cy="22" r="1.4"/><circle cx="222" cy="16" r="1.8"/><circle cx="288" cy="28" r="1.5"/></g>
    <path d="M0 108 Q160 76 320 108 L320 132 L0 132 Z" fill="#2D6A74" stroke="#F0B64D" stroke-width="2"/>
    <!-- Orbital AI satellites -->
    <ellipse cx="150" cy="60" rx="134" ry="28" fill="none" stroke="#F0B64D" stroke-width="1.8" stroke-dasharray="4 4" transform="rotate(-10 150 60)"/>
    <g transform="translate(80 46) rotate(-14)"><rect x="-14" y="-3" width="10" height="6" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1"/><rect x="4" y="-3" width="10" height="6" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1"/><rect x="-4" y="-5" width="8" height="10" fill="#F0B64D"/></g>
    <g transform="translate(160 34) rotate(-10)"><rect x="-18" y="-4" width="12" height="8" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1.2"/><rect x="6" y="-4" width="12" height="8" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1.2"/><rect x="-6" y="-6" width="12" height="12" fill="#C93B2B" stroke="#F6EFE2" stroke-width="1.1"/></g>
    <!-- Observatory dome left -->
    <path d="M30 112 A22 22 0 0 1 74 112 Z" fill="#F6EFE2" stroke="#132238" stroke-width="2"/>
    <line x1="58" y1="94" x2="146" y2="38" stroke="#C93B2B" stroke-width="2.2" stroke-dasharray="3 3"/>
    <!-- Right: Golden PVC-to-oil catalyst lab flask -->
    <path d="M242 42 L260 42 L260 60 L282 94 C286 100 282 106 274 106 L228 106 C220 106 216 100 220 94 L242 60 Z" fill="#F6EFE2" stroke="#132238" stroke-width="2"/>
    <path d="M228 92 L274 92 L278 100 C279 103 277 104 273 104 L229 104 C225 104 223 103 224 100 Z" fill="#D9932B"/>
    <path d="M251 66 C251 66 260 78 260 83 A9 9 0 0 1 242 83 C242 78 251 66 251 66 Z" fill="#D9932B" stroke="#132238" stroke-width="1.4"/>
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
