/**
 * Unified 5-color risograph editorial SVG illustration library (9 bespoke drawn scenes)
 * crafted to harmonize seamlessly with the 3 AI risograph lead illustrations in a single
 * 12-scene World News visual edition (#132238 navy, #F6EFE2 cream, #C93B2B vermilion,
 * #D9932B amber gold, #2D6A74 slate teal). Zero text, crisp silhouettes at 300px scale.
 */

const GRAIN = `
  <defs>
    <filter id="g" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.07  0 0 0 0 0.13  0 0 0 0 0.22  0 0 0 0.08 0" in="n" result="t"/>
      <feBlend mode="multiply" in="SourceGraphic" in2="t"/>
    </filter>
    <linearGradient id="skyWarm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#132238"/><stop offset="60%" stop-color="#255164"/><stop offset="100%" stop-color="#E7B460"/>
    </linearGradient>
    <linearGradient id="skyCream" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FAF3E3"/><stop offset="72%" stop-color="#F0DBB6"/><stop offset="100%" stop-color="#DFAA57"/>
    </linearGradient>
  </defs>
`;

/** 4. Ukraine Black Sea Grain Ceasefire & Children Returned */
function svgUkraine() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 112" width="320" height="112">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="112" fill="url(#skyWarm)"/>
    <circle cx="242" cy="40" r="24" fill="#F0B64D"/>
    <path d="M0 72 Q80 62 160 72 T320 68 L320 112 L0 112 Z" fill="#132238"/>
    <path d="M0 84 Q90 76 180 86 T320 82 L320 112 L0 112 Z" fill="#235468"/>
    <!-- Grain cargo ship silhouette -->
    <polygon points="56,74 192,74 180,90 66,90" fill="#132238" stroke="#F6EFE2" stroke-width="1.5"/>
    <rect x="64" y="64" width="114" height="10" fill="#D9932B" stroke="#132238" stroke-width="1.4"/>
    <rect x="150" y="48" width="24" height="16" fill="#F6EFE2" stroke="#132238" stroke-width="1.4"/>
    <rect x="156" y="42" width="6" height="6" fill="#C93B2B"/>
    <!-- Golden wheat stalks on left -->
    <g stroke="#F0B64D" stroke-width="2" fill="#F0B64D">
      <path d="M22 108 Q26 76 38 48" fill="none"/><ellipse cx="34" cy="56" rx="5" ry="2.2" transform="rotate(-35 34 56)"/>
      <ellipse cx="38" cy="64" rx="5" ry="2.2" transform="rotate(28 38 64)"/><ellipse cx="30" cy="68" rx="5" ry="2.2" transform="rotate(-35 30 68)"/>
    </g>
    <!-- White peace dove carrying olive sprig above Black Sea -->
    <path d="M214 38 Q228 24 246 32 Q254 20 268 24 Q256 36 248 44 Q234 48 218 46 Z" fill="#F6EFE2" stroke="#132238" stroke-width="1.4"/>
    <path d="M206 46 Q216 44 224 48" stroke="#45C486" stroke-width="2" fill="none"/>
    <!-- Distant power pylon silhouette on horizon -->
    <path d="M288 72 L294 34 L300 72 M286 48 L302 48 M284 58 L304 58" stroke="#132238" stroke-width="1.6" fill="none"/>
  </g></svg>`;
}

/** 5. U.S. Air Force Cloud One Cyber Breach */
function svgCyber() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 112" width="320" height="112">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="112" fill="#132238"/>
    <g stroke="#2D6A74" stroke-width="0.9" opacity="0.45">
      <line x1="0" y1="22" x2="320" y2="22"/><line x1="0" y1="44" x2="320" y2="44"/><line x1="0" y1="66" x2="320" y2="66"/><line x1="0" y1="88" x2="320" y2="88"/>
      <line x1="40" y1="0" x2="40" y2="112"/><line x1="100" y1="0" x2="100" y2="112"/><line x1="160" y1="0" x2="160" y2="112"/><line x1="220" y1="0" x2="220" y2="112"/><line x1="280" y1="0" x2="280" y2="112"/>
    </g>
    <!-- Radar rings -->
    <circle cx="160" cy="58" r="46" fill="none" stroke="#F0B64D" stroke-width="1.2" opacity="0.35"/>
    <circle cx="160" cy="58" r="30" fill="none" stroke="#C93B2B" stroke-width="1.4" opacity="0.65"/>
    <!-- Fortress cloud with breached vermilion crack -->
    <path d="M98 78 L222 78 C236 78 244 68 242 56 C240 45 230 39 219 41 C214 24 196 16 178 22 C164 12 140 16 132 32 C114 30 96 42 94 58 C92 70 94 78 98 78 Z" fill="#2D6A74" stroke="#F6EFE2" stroke-width="2"/>
    <polyline points="170,18 158,42 172,50 152,78" fill="none" stroke="#C93B2B" stroke-width="4.5" stroke-linejoin="round"/>
    <polyline points="170,18 158,42 172,50 152,78" fill="none" stroke="#F6EFE2" stroke-width="1.4" stroke-linejoin="round"/>
    <!-- Stylized jet silhouette & server rack columns -->
    <polygon points="48,54 78,46 66,56 78,66" fill="#F6EFE2"/>
    <rect x="256" y="28" width="38" height="62" rx="3" fill="#1C3552" stroke="#F0B64D" stroke-width="1.6"/>
    <g fill="#F0B64D"><rect x="262" y="36" width="26" height="5"/><rect x="262" y="48" width="26" height="5"/><rect x="262" y="60" width="26" height="5" fill="#C93B2B"/><rect x="262" y="72" width="26" height="5"/></g>
  </g></svg>`;
}

/** 6. SAP Weighs 10,000+ AI Cuts */
function svgSap() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 112" width="320" height="112">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="112" fill="url(#skyCream)"/>
    <rect y="0" width="320" height="32" fill="#132238"/><rect y="82" width="320" height="30" fill="#132238"/>
    <!-- Stepping down workforce bars -->
    <rect x="20" y="38" width="22" height="44" fill="#2D6A74" stroke="#132238" stroke-width="1.6"/>
    <rect x="48" y="49" width="22" height="33" fill="#2D6A74" stroke="#132238" stroke-width="1.6"/>
    <rect x="76" y="60" width="22" height="22" fill="#C93B2B" stroke="#132238" stroke-width="1.6"/>
    <rect x="104" y="69" width="22" height="13" fill="#C93B2B" stroke="#132238" stroke-width="1.6"/>
    <polyline points="24,28 74,44 120,62" fill="none" stroke="#C93B2B" stroke-width="3.8" stroke-linecap="round"/>
    <polygon points="126,64 114,65 119,55" fill="#C93B2B"/>
    <!-- European corporate glass HQ -->
    <polygon points="140,82 140,18 180,10 180,82" fill="#132238" stroke="#F6EFE2" stroke-width="1.6"/>
    <polygon points="180,10 206,20 206,82 180,82" fill="#2D6A74" stroke="#132238" stroke-width="1.6"/>
    <g fill="#F6EFE2"><rect x="148" y="24" width="10" height="6"/><rect x="163" y="21" width="10" height="6"/><rect x="148" y="38" width="10" height="6"/><rect x="163" y="35" width="10" height="6"/><rect x="148" y="52" width="10" height="6"/><rect x="163" y="49" width="10" height="6"/></g>
    <!-- AI golden neural cluster -->
    <g stroke="#D9932B" stroke-width="2"><line x1="206" y1="40" x2="244" y2="36"/><line x1="206" y1="56" x2="244" y2="64"/><line x1="244" y1="36" x2="282" y2="48"/><line x1="244" y1="64" x2="282" y2="48"/><line x1="282" y1="48" x2="304" y2="28"/></g>
    <g stroke="#132238" stroke-width="1.5"><circle cx="244" cy="36" r="6" fill="#D9932B"/><circle cx="244" cy="64" r="5" fill="#F6EFE2"/><circle cx="282" cy="48" r="8" fill="#C93B2B"/><circle cx="304" cy="28" r="5" fill="#D9932B"/></g>
  </g></svg>`;
}

/** 7. WHO Global Measles Deaths Hit Record Low */
function svgHealth() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 112" width="320" height="112">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="112" fill="#132238"/>
    <path d="M0 78 Q100 62 200 84 T320 76 L320 112 L0 112 Z" fill="#F6EFE2"/>
    <!-- Globe + golden shield -->
    <circle cx="88" cy="60" r="34" fill="#2D6A74" stroke="#F6EFE2" stroke-width="2"/>
    <path d="M68 42 Q82 34 94 44 Q98 54 88 62 Q76 66 70 72 Z" fill="#F6EFE2" opacity="0.86"/>
    <path d="M114 34 L142 42 L142 66 C142 81 128 89 114 95 C100 89 86 81 86 66 L86 42 Z" fill="#D9932B" stroke="#132238" stroke-width="2.2"/>
    <path d="M114 40 L135 46 L135 64 C135 76 125 82 114 87 C103 82 93 76 93 64 L93 46 Z" fill="#F6EFE2"/>
    <rect x="110" y="50" width="8" height="24" rx="1.5" fill="#237356"/><rect x="102" y="58" width="24" height="8" rx="1.5" fill="#237356"/>
    <!-- Dramatic -91% downward curve + warning triangle -->
    <path d="M164 24 C198 30 222 68 268 86 L296 86" fill="none" stroke="#45C486" stroke-width="5" stroke-linecap="round"/>
    <polygon points="304,86 290,79 290,93" fill="#45C486"/>
    <g transform="translate(238 22) rotate(18)"><rect x="0" y="6" width="14" height="24" rx="3" fill="#F6EFE2" stroke="#132238" stroke-width="1.6"/><rect x="3" y="15" width="8" height="12" fill="#2D6A74"/><rect x="3" y="2" width="8" height="5" fill="#D9932B"/></g>
    <polygon points="282,48 293,68 271,68" fill="#C93B2B" stroke="#F6EFE2" stroke-width="1.5"/>
    <rect x="280.5" y="54" width="3" height="6" fill="#F6EFE2"/><rect x="280.5" y="62" width="3" height="2.5" fill="#F6EFE2"/>
  </g></svg>`;
}

/** 8. Tokyo Gaza Recovery Talks */
function svgTokyo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 112" width="320" height="112">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="112" fill="url(#skyWarm)"/>
    <circle cx="228" cy="46" r="28" fill="#C93B2B"/>
    <polygon points="150,78 218,30 238,30 306,78" fill="#132238"/>
    <polygon points="218,30 238,30 247,39 234,37 228,42 222,37 209,39" fill="#F6EFE2"/>
    <g fill="#132238"><rect x="14" y="44" width="18" height="34"/><rect x="36" y="34" width="22" height="44"/><polygon points="84,22 75,78 93,78" fill="#C93B2B"/><rect x="78" y="46" width="12" height="4" fill="#F6EFE2"/><rect x="104" y="46" width="20" height="32"/></g>
    <rect y="76" width="320" height="36" fill="#F6EFE2"/>
    <ellipse cx="160" cy="96" rx="124" ry="22" fill="#132238" stroke="#D9932B" stroke-width="2.4"/>
    <ellipse cx="160" cy="95" rx="102" ry="15" fill="#234D5B"/>
    <rect x="128" y="66" width="12" height="24" fill="#F6EFE2" stroke="#132238" stroke-width="1.5"/>
    <rect x="143" y="58" width="15" height="32" fill="#D9932B" stroke="#132238" stroke-width="1.5"/>
    <rect x="161" y="68" width="12" height="22" fill="#F6EFE2" stroke="#132238" stroke-width="1.5"/>
    <path d="M180 96 Q210 86 244 88" fill="none" stroke="#F6EFE2" stroke-width="2.2"/>
    <g fill="#45C486" stroke="#132238" stroke-width="1"><ellipse cx="198" cy="87" rx="7" ry="3" transform="rotate(-24 198 87)"/><ellipse cx="218" cy="84" rx="7" ry="3" transform="rotate(-12 218 84)"/><ellipse cx="212" cy="96" rx="7" ry="3" transform="rotate(20 212 96)"/><ellipse cx="234" cy="94" rx="7" ry="3" transform="rotate(14 234 94)"/></g>
  </g></svg>`;
}

/** 9. UN FAO/WFP Hunger Hotspots Alert (Africa & Yemen) */
function svgAfrica() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 112" width="320" height="112">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="112" fill="url(#skyCream)"/>
    <circle cx="260" cy="36" r="24" fill="#C93B2B" opacity="0.88"/>
    <!-- Cracked arid ground & desert dunes -->
    <path d="M0 72 Q90 56 180 72 T320 66 L320 112 L0 112 Z" fill="#C47835"/>
    <path d="M0 88 Q110 78 220 92 T320 86 L320 112 L0 112 Z" fill="#132238"/>
    <!-- Stylized Africa + Horn silhouette highlighted in vermilion -->
    <path d="M56 18 L104 16 L130 34 L142 58 L122 92 L102 104 L88 92 L78 64 L54 44 Z" fill="#132238" stroke="#F6EFE2" stroke-width="1.8"/>
    <!-- 5 hotspot pulses (Sudan, South Sudan, Somalia, N. Nigeria, Yemen) -->
    <g fill="#C93B2B" stroke="#F6EFE2" stroke-width="1.3">
      <circle cx="80" cy="48" r="5"/><circle cx="110" cy="46" r="6"/><circle cx="112" cy="60" r="5"/><circle cx="132" cy="60" r="5.5"/><circle cx="138" cy="38" r="5"/>
    </g>
    <!-- Aid crate & wheat bowl symbol on right -->
    <rect x="192" y="54" width="44" height="32" rx="3" fill="#2D6A74" stroke="#132238" stroke-width="2"/>
    <line x1="192" y1="68" x2="236" y2="68" stroke="#F6EFE2" stroke-width="2"/>
    <line x1="214" y1="54" x2="214" y2="86" stroke="#F6EFE2" stroke-width="2"/>
    <path d="M250 78 Q272 96 294 78 Z" fill="#F6EFE2" stroke="#132238" stroke-width="2"/>
  </g></svg>`;
}

/** 10. Global Pushback on 25% U.S. Tariffs (China, India, Trade) */
function svgTrade() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 112" width="320" height="112">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="112" fill="url(#skyWarm)"/>
    <rect y="78" width="320" height="34" fill="#132238"/>
    <!-- Port gantry crane & stacked shipping containers -->
    <path d="M36 78 L36 22 L116 22 M36 42 L78 22 M54 22 L54 78" stroke="#F0B64D" stroke-width="3.2" fill="none"/>
    <rect x="74" y="54" width="44" height="24" fill="#C93B2B" stroke="#132238" stroke-width="1.8"/>
    <rect x="122" y="54" width="44" height="24" fill="#2D6A74" stroke="#132238" stroke-width="1.8"/>
    <rect x="98" y="30" width="44" height="24" fill="#D9932B" stroke="#132238" stroke-width="1.8"/>
    <!-- Bold opposing tariff barrier arrows -->
    <rect x="186" y="20" width="12" height="62" fill="#C93B2B" stroke="#F6EFE2" stroke-width="1.6"/>
    <path d="M214 40 L286 40" stroke="#F0B64D" stroke-width="4.5" stroke-linecap="round"/>
    <polygon points="204,40 220,32 220,48" fill="#F0B64D"/>
    <path d="M214 64 L286 64" stroke="#F6EFE2" stroke-width="4.5" stroke-linecap="round"/>
    <polygon points="296,64 280,56 280,72" fill="#F6EFE2"/>
  </g></svg>`;
}

/** 11. SpaceX Starmind Orbital AI Satellites vs Astronomy */
function svgSpace() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 112" width="320" height="112">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="112" fill="#0F1C30"/>
    <!-- Starfield -->
    <g fill="#F6EFE2"><circle cx="38" cy="24" r="1.4"/><circle cx="92" cy="16" r="1.8"/><circle cx="154" cy="20" r="1.2"/><circle cx="216" cy="14" r="1.6"/><circle cx="286" cy="26" r="1.5"/><circle cx="64" cy="46" r="1.2"/></g>
    <!-- Earth curvature glow -->
    <path d="M0 94 Q160 64 320 94 L320 112 L0 112 Z" fill="#2D6A74" stroke="#F0B64D" stroke-width="2"/>
    <!-- Orbital AI satellite constellation ring -->
    <ellipse cx="166" cy="54" rx="136" ry="26" fill="none" stroke="#F0B64D" stroke-width="1.6" stroke-dasharray="4 4" transform="rotate(-10 166 54)"/>
    <!-- Three crisp geometric satellites -->
    <g transform="translate(88 40) rotate(-14)"><rect x="-14" y="-3" width="10" height="6" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1"/><rect x="4" y="-3" width="10" height="6" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1"/><rect x="-4" y="-5" width="8" height="10" fill="#F0B64D"/></g>
    <g transform="translate(174 28) rotate(-10)"><rect x="-18" y="-4" width="12" height="8" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1.2"/><rect x="6" y="-4" width="12" height="8" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1.2"/><rect x="-6" y="-6" width="12" height="12" fill="#C93B2B" stroke="#F6EFE2" stroke-width="1"/></g>
    <g transform="translate(254 36) rotate(-6)"><rect x="-14" y="-3" width="10" height="6" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1"/><rect x="4" y="-3" width="10" height="6" fill="#2D6A74" stroke="#F6EFE2" stroke-width="1"/><rect x="-4" y="-5" width="8" height="10" fill="#F0B64D"/></g>
    <!-- Ground observatory dome & telescope beam clashing with satellite streak -->
    <path d="M36 96 A20 20 0 0 1 76 96 Z" fill="#F6EFE2" stroke="#132238" stroke-width="1.8"/>
    <line x1="62" y1="80" x2="152" y2="30" stroke="#C93B2B" stroke-width="2" stroke-dasharray="3 3"/>
  </g></svg>`;
}

/** 12. Science Breakthrough: PVC Plastic to Lubricant Oil + Leatherback Turtle */
function svgScience() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 112" width="320" height="112">${GRAIN}<g filter="url(#g)">
    <rect width="320" height="112" fill="url(#skyCream)"/>
    <rect y="82" width="320" height="30" fill="#235468"/>
    <!-- Left: Plastic pipe/polymer hexagons transforming via glowing catalyst -->
    <polygon points="44,32 62,22 80,32 80,52 62,62 44,52" fill="#2D6A74" stroke="#132238" stroke-width="2"/>
    <polygon points="80,52 98,42 116,52 116,72 98,82 80,72" fill="#132238" stroke="#F6EFE2" stroke-width="1.8"/>
    <path d="M124 54 L164 54" stroke="#C93B2B" stroke-width="4.5" stroke-linecap="round"/>
    <polygon points="172,54 158,46 158,62" fill="#C93B2B"/>
    <!-- Right: Golden engine oil droplet inside laboratory flask -->
    <path d="M204 20 L224 20 L224 40 L248 76 C252 82 248 88 240 88 L188 88 C180 88 176 82 180 76 L204 40 Z" fill="#F6EFE2" stroke="#132238" stroke-width="2.2"/>
    <path d="M188 74 L240 74 L244 82 C245 85 243 86 239 86 L189 86 C185 86 183 85 184 82 Z" fill="#D9932B"/>
    <path d="M214 44 C214 44 224 58 224 64 A10 10 0 0 1 204 64 C204 58 214 44 214 44 Z" fill="#D9932B" stroke="#132238" stroke-width="1.5"/>
    <!-- Leaf / eco turtle crest bottom right -->
    <ellipse cx="282" cy="94" rx="18" ry="10" fill="#45C486" stroke="#132238" stroke-width="1.8"/>
    <circle cx="302" cy="92" r="5" fill="#45C486" stroke="#132238" stroke-width="1.5"/>
  </g></svg>`;
}

export function getVectorArtDataUris() {
  const enc = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`;
  return {
    ukraine: enc(svgUkraine()),
    cyber: enc(svgCyber()),
    sap: enc(svgSap()),
    health: enc(svgHealth()),
    tokyo: enc(svgTokyo()),
    africa: enc(svgAfrica()),
    trade: enc(svgTrade()),
    space: enc(svgSpace()),
    science: enc(svgScience()),
  };
}
