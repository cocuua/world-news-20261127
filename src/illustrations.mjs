/**
 * Unified 5-color risograph editorial SVG illustrations matching the navy (#132238),
 * warm cream (#F6EFE2), vermilion (#C93B2B), amber gold (#D9932B), and slate teal (#2D6A74)
 * printmaking palette of the lead news artwork. Zero text, crisp at 300px thumbnail scale.
 */

const RISO_GRAIN_DEFS = `
  <defs>
    <filter id="risoGrain" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.07  0 0 0 0 0.13  0 0 0 0 0.22  0 0 0 0.08 0" in="noise" result="tint"/>
      <feBlend mode="multiply" in="SourceGraphic" in2="tint"/>
    </filter>
    <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#132238"/>
      <stop offset="58%" stop-color="#21465C"/>
      <stop offset="100%" stop-color="#E7B35F"/>
    </linearGradient>
    <linearGradient id="warmPaper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FAF3E3"/>
      <stop offset="68%" stop-color="#F2DFBE"/>
      <stop offset="100%" stop-color="#E4B262"/>
    </linearGradient>
  </defs>
`;

/** 3. OpenAI Countersues Apple — AI neural polyhedron vs minimalist hardware across courtroom scales & gavel */
export function svgTechCourtroom() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 170" width="460" height="170">
  ${RISO_GRAIN_DEFS}
  <g filter="url(#risoGrain)">
    <rect width="460" height="170" fill="url(#warmPaper)"/>
    <!-- Split editorial backdrop -->
    <polygon points="0,0 232,0 210,170 0,170" fill="#132238"/>
    <polygon points="232,0 460,0 460,170 210,170" fill="#234D5B"/>
    <!-- Subtle geometric sun-arc behind gavel -->
    <circle cx="230" cy="116" r="68" fill="#F6EFE2" opacity="0.92"/>
    <circle cx="230" cy="116" r="52" fill="#E8A944" opacity="0.28"/>

    <!-- LEFT: Glowing AI neural constellation sphere -->
    <circle cx="98" cy="86" r="46" fill="#D9932B" opacity="0.22"/>
    <circle cx="98" cy="86" r="34" fill="#1B3554" stroke="#F0B64D" stroke-width="2.5"/>
    <g stroke="#F6EFE2" stroke-width="1.6" opacity="0.88">
      <line x1="98" y1="54" x2="72" y2="78"/>
      <line x1="98" y1="54" x2="124" y2="78"/>
      <line x1="72" y1="78" x2="124" y2="78"/>
      <line x1="72" y1="78" x2="80" y2="110"/>
      <line x1="124" y1="78" x2="116" y2="110"/>
      <line x1="80" y1="110" x2="116" y2="110"/>
      <line x1="98" y1="54" x2="98" y2="92"/>
      <line x1="72" y1="78" x2="98" y2="92"/>
      <line x1="124" y1="78" x2="98" y2="92"/>
      <line x1="80" y1="110" x2="98" y2="92"/>
      <line x1="116" y1="110" x2="98" y2="92"/>
    </g>
    <g fill="#F0B64D" stroke="#132238" stroke-width="1.5">
      <circle cx="98" cy="54" r="5"/>
      <circle cx="72" cy="78" r="5"/>
      <circle cx="124" cy="78" r="5"/>
      <circle cx="80" cy="110" r="5"/>
      <circle cx="116" cy="110" r="5"/>
      <circle cx="98" cy="92" r="7" fill="#C93B2B"/>
    </g>
    <!-- Outward signal rays -->
    <path d="M142 74 L172 64 M146 88 L178 88 M142 102 L172 112" stroke="#D9932B" stroke-width="2.5" stroke-linecap="round"/>

    <!-- RIGHT: Sleek smartphone & silicon supply-chain chip -->
    <rect x="332" y="34" width="66" height="106" rx="10" fill="#132238" stroke="#F6EFE2" stroke-width="2.5"/>
    <rect x="340" y="44" width="50" height="82" rx="4" fill="#2D6A74"/>
    <rect x="357" y="38" width="16" height="3" rx="1.5" fill="#F6EFE2"/>
    <!-- Internal silicon chip motif -->
    <rect x="351" y="68" width="28" height="28" rx="3" fill="#132238" stroke="#D9932B" stroke-width="2"/>
    <rect x="358" y="75" width="14" height="14" fill="#D9932B"/>
    <g stroke="#F6EFE2" stroke-width="1.8">
      <line x1="357" y1="62" x2="357" y2="68"/><line x1="365" y1="62" x2="365" y2="68"/><line x1="373" y1="62" x2="373" y2="68"/>
      <line x1="357" y1="96" x2="357" y2="102"/><line x1="365" y1="96" x2="365" y2="102"/><line x1="373" y1="96" x2="373" y2="102"/>
    </g>
    <!-- Hardware electric clash arcs -->
    <polyline points="322,68 302,76 312,86 286,94" fill="none" stroke="#C93B2B" stroke-width="3" stroke-linejoin="round"/>
    <polyline points="322,108 298,104 306,114 282,116" fill="none" stroke="#D9932B" stroke-width="2.4" stroke-linejoin="round"/>

    <!-- CENTER: Editorial courtroom scales & gavel -->
    <rect x="225" y="42" width="10" height="102" fill="#132238"/>
    <rect x="192" y="140" width="76" height="12" rx="2" fill="#132238"/>
    <rect x="180" y="150" width="100" height="8" rx="2" fill="#C93B2B"/>
    <!-- Tilted balance beam -->
    <line x1="176" y1="54" x2="284" y2="44" stroke="#C93B2B" stroke-width="5" stroke-linecap="round"/>
    <circle cx="230" cy="49" r="7" fill="#D9932B" stroke="#132238" stroke-width="2.5"/>
    <!-- Scale pans -->
    <line x1="180" y1="54" x2="168" y2="86" stroke="#132238" stroke-width="2"/>
    <line x1="180" y1="54" x2="192" y2="86" stroke="#132238" stroke-width="2"/>
    <path d="M162 86 Q180 100 198 86 Z" fill="#D9932B" stroke="#132238" stroke-width="2"/>
    <line x1="280" y1="45" x2="268" y2="77" stroke="#132238" stroke-width="2"/>
    <line x1="280" y1="45" x2="292" y2="77" stroke="#132238" stroke-width="2"/>
    <path d="M262 77 Q280 91 298 77 Z" fill="#D9932B" stroke="#132238" stroke-width="2"/>
    <!-- Bold diagonal gavel -->
    <g transform="translate(230 112) rotate(-32)">
      <rect x="-6" y="4" width="12" height="44" rx="3" fill="#C93B2B" stroke="#132238" stroke-width="2.2"/>
      <rect x="-26" y="-12" width="52" height="22" rx="4" fill="#132238" stroke="#F6EFE2" stroke-width="2"/>
      <rect x="-22" y="-12" width="8" height="22" fill="#D9932B"/>
      <rect x="14" y="-12" width="8" height="22" fill="#D9932B"/>
    </g>
  </g>
</svg>`;
}

/** 4. SAP Weighs 10,000+ AI Cuts — European corporate towers morphing into golden AI matrix & downward workforce bars */
export function svgSapAiRestructure() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 170" width="460" height="170">
  ${RISO_GRAIN_DEFS}
  <g filter="url(#risoGrain)">
    <rect width="460" height="170" fill="url(#warmPaper)"/>
    <!-- Sunset horizontal editorial bands -->
    <rect y="0" width="460" height="48" fill="#132238"/>
    <rect y="48" width="460" height="36" fill="#234B5D"/>
    <rect y="84" width="460" height="40" fill="#E6BE78"/>
    <rect y="124" width="460" height="46" fill="#132238"/>

    <!-- LEFT: Downward workforce restructuring step bars & empty desk silhouettes -->
    <g>
      <rect x="26" y="54" width="32" height="72" fill="#2D6A74" stroke="#132238" stroke-width="2"/>
      <rect x="66" y="72" width="32" height="54" fill="#2D6A74" stroke="#132238" stroke-width="2"/>
      <rect x="106" y="92" width="32" height="34" fill="#C93B2B" stroke="#132238" stroke-width="2"/>
      <rect x="146" y="106" width="32" height="20" fill="#C93B2B" stroke="#132238" stroke-width="2"/>
      <!-- Bold vermilion downward trend arrow -->
      <polyline points="32,42 98,64 166,94" fill="none" stroke="#C93B2B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="174,97 156,98 164,84" fill="#C93B2B"/>
    </g>

    <!-- CENTER: Modern European glass HQ tower -->
    <polygon points="196,126 196,26 254,14 254,126" fill="#132238" stroke="#F6EFE2" stroke-width="2"/>
    <polygon points="254,14 294,28 294,126 254,126" fill="#2D6A74" stroke="#132238" stroke-width="2"/>
    <!-- Lit windows transitioning from cool cream to amber AI nodes -->
    <g fill="#F6EFE2" opacity="0.88">
      <rect x="206" y="34" width="14" height="8"/><rect x="228" y="30" width="14" height="8"/>
      <rect x="206" y="50" width="14" height="8"/><rect x="228" y="46" width="14" height="8"/>
      <rect x="206" y="66" width="14" height="8"/><rect x="228" y="62" width="14" height="8"/>
      <rect x="206" y="82" width="14" height="8"/><rect x="228" y="78" width="14" height="8"/>
      <rect x="206" y="98" width="14" height="8"/><rect x="228" y="94" width="14" height="8"/>
    </g>
    <g fill="#D9932B">
      <rect x="262" y="38" width="22" height="7"/>
      <rect x="262" y="54" width="22" height="7"/>
      <rect x="262" y="70" width="22" height="7"/>
      <rect x="262" y="86" width="22" height="7"/>
    </g>

    <!-- RIGHT: Rising golden AI neural circuit matrix -->
    <circle cx="378" cy="70" r="46" fill="#D9932B" opacity="0.22"/>
    <g stroke="#F0B64D" stroke-width="2.4">
      <line x1="294" y1="54" x2="344" y2="54"/>
      <line x1="294" y1="74" x2="344" y2="90"/>
      <line x1="344" y1="54" x2="386" y2="34"/>
      <line x1="344" y1="54" x2="394" y2="70"/>
      <line x1="344" y1="90" x2="394" y2="70"/>
      <line x1="344" y1="90" x2="398" y2="108"/>
      <line x1="386" y1="34" x2="430" y2="52"/>
      <line x1="394" y1="70" x2="430" y2="52"/>
      <line x1="394" y1="70" x2="432" y2="94"/>
    </g>
    <g fill="#F6EFE2" stroke="#132238" stroke-width="2">
      <circle cx="344" cy="54" r="7" fill="#D9932B"/>
      <circle cx="344" cy="90" r="6" fill="#F6EFE2"/>
      <circle cx="386" cy="34" r="7" fill="#D9932B"/>
      <circle cx="394" cy="70" r="10" fill="#C93B2B"/>
      <circle cx="398" cy="108" r="6" fill="#D9932B"/>
      <circle cx="430" cy="52" r="6" fill="#F6EFE2"/>
      <circle cx="432" cy="94" r="6" fill="#D9932B"/>
    </g>

    <!-- Foreground stylized office chairs / human silhouettes -->
    <g fill="#F6EFE2" opacity="0.85">
      <circle cx="44" cy="142" r="5"/><path d="M36 162 Q44 150 52 162 Z"/>
      <circle cx="72" cy="142" r="5"/><path d="M64 162 Q72 150 80 162 Z"/>
      <circle cx="100" cy="142" r="5" fill="#C93B2B"/><path d="M92 162 Q100 150 108 162 Z" fill="#C93B2B"/>
      <circle cx="128" cy="142" r="5" fill="#C93B2B" opacity="0.55"/><path d="M120 162 Q128 150 136 162 Z" fill="#C93B2B" opacity="0.55"/>
    </g>
    <!-- Ascending AI light wave along floor -->
    <path d="M294 154 C338 154 360 138 438 134" fill="none" stroke="#F0B64D" stroke-width="3.5" stroke-linecap="round"/>
  </g>
</svg>`;
}

/** 5. WHO Measles Deaths at Historic Low — Protected globe, vaccine shield, sweeping downward mortality curve & gap warning */
export function svgWhoHealth() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 170" width="460" height="170">
  ${RISO_GRAIN_DEFS}
  <g filter="url(#risoGrain)">
    <rect width="460" height="170" fill="#132238"/>
    <!-- Soft cream horizon wave -->
    <path d="M0 118 Q130 92 260 124 T460 112 L460 170 L0 170 Z" fill="#F6EFE2"/>
    <path d="M0 138 Q160 118 320 146 T460 138 L460 170 L0 170 Z" fill="#E9D8B8"/>

    <!-- LEFT-CENTER: Stylized editorial globe with protective golden shield -->
    <circle cx="132" cy="92" r="50" fill="#2D6A74" stroke="#F6EFE2" stroke-width="2.5"/>
    <!-- Stylized continents & meridian arcs -->
    <path d="M104 68 Q120 56 138 66 Q146 76 134 88 Q120 90 112 102 Q100 88 104 68 Z" fill="#F6EFE2" opacity="0.88"/>
    <path d="M148 82 Q166 74 174 94 Q168 114 150 112 Q140 100 148 82 Z" fill="#F6EFE2" opacity="0.82"/>
    <ellipse cx="132" cy="92" rx="24" ry="50" fill="none" stroke="#132238" stroke-width="1.6" opacity="0.45"/>
    <line x1="82" y1="92" x2="182" y2="92" stroke="#132238" stroke-width="1.6" opacity="0.45"/>

    <!-- Medical shield overlapping globe -->
    <path d="M174 52 L212 62 L212 96 C212 118 193 130 174 138 C155 130 136 118 136 96 L136 62 Z" fill="#D9932B" stroke="#132238" stroke-width="3"/>
    <path d="M174 61 L203 69 L203 94 C203 111 189 120 174 127 C159 120 145 111 145 94 L145 69 Z" fill="#F6EFE2"/>
    <!-- Crisp teal medical cross -->
    <rect x="168" y="75" width="12" height="36" rx="2" fill="#237356"/>
    <rect x="156" y="87" width="36" height="12" rx="2" fill="#237356"/>

    <!-- RIGHT: Sweeping dramatic downward mortality curve (-91%) + vaccine vial + gap alert -->
    <g stroke="#2D6A74" stroke-width="1" opacity="0.35">
      <line x1="234" y1="32" x2="434" y2="32"/>
      <line x1="234" y1="64" x2="434" y2="64"/>
      <line x1="234" y1="96" x2="434" y2="96"/>
      <line x1="234" y1="128" x2="434" y2="128"/>
    </g>
    <!-- Filled downward ribbon -->
    <path d="M238 36 C284 44 316 98 378 124 L426 124 L426 134 L238 134 Z" fill="#237356" opacity="0.25"/>
    <path d="M238 36 C284 44 316 98 378 124 L416 124" fill="none" stroke="#45C486" stroke-width="6" stroke-linecap="round"/>
    <polygon points="428,124 410,115 410,133" fill="#45C486"/>

    <!-- Stylized clean vaccine vial on upper right -->
    <g transform="translate(342 36) rotate(18)">
      <rect x="0" y="10" width="22" height="36" rx="4" fill="#F6EFE2" stroke="#132238" stroke-width="2.2"/>
      <rect x="4" y="24" width="14" height="18" fill="#2D6A74"/>
      <rect x="4" y="3" width="14" height="7" rx="1.5" fill="#D9932B" stroke="#132238" stroke-width="1.8"/>
    </g>

    <!-- Contrasting vermilion warning spark on vaccine-gap horizon -->
    <circle cx="406" cy="96" r="14" fill="#C93B2B" opacity="0.26"/>
    <polygon points="406,80 420,104 392,104" fill="#C93B2B" stroke="#F6EFE2" stroke-width="2"/>
    <rect x="404" y="88" width="4" height="8" fill="#F6EFE2"/>
    <rect x="404" y="98" width="4" height="3" fill="#F6EFE2"/>
  </g>
</svg>`;
}

/** 6. Tokyo Gaza Recovery Talks — Mount Fuji & rising vermilion sun behind diplomatic round table, olive branch & rebuilding blocks */
export function svgTokyoDiplomacy() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 170" width="460" height="170">
  ${RISO_GRAIN_DEFS}
  <g filter="url(#risoGrain)">
    <rect width="460" height="170" fill="url(#duskSky)"/>
    <!-- Rising warm vermilion sun behind distant Mount Fuji -->
    <circle cx="324" cy="72" r="44" fill="#C93B2B"/>
    <circle cx="324" cy="72" r="54" fill="#D9932B" opacity="0.2"/>
    <!-- Mount Fuji iconic silhouette -->
    <polygon points="212,118 310,48 338,48 440,118" fill="#132238"/>
    <polygon points="310,48 338,48 352,62 334,58 324,66 314,58 296,62" fill="#F6EFE2"/>
    <!-- Tokyo skyline crisp editorial blocks -->
    <g fill="#132238">
      <rect x="14" y="72" width="22" height="46"/>
      <rect x="40" y="56" width="28" height="62"/>
      <rect x="74" y="80" width="24" height="38"/>
      <!-- Tokyo Tower stylized spire -->
      <polygon points="122,36 110,118 134,118" fill="#C93B2B"/>
      <rect x="114" y="72" width="16" height="5" fill="#F6EFE2"/>
      <rect x="117" y="54" width="10" height="4" fill="#F6EFE2"/>
      <rect x="148" y="68" width="26" height="50"/>
      <rect x="180" y="84" width="22" height="34"/>
    </g>

    <!-- Warm cream architectural reconstruction & diplomatic round table foreground -->
    <rect y="114" width="460" height="56" fill="#F6EFE2"/>
    <ellipse cx="230" cy="144" rx="176" ry="32" fill="#132238" stroke="#D9932B" stroke-width="3"/>
    <ellipse cx="230" cy="142" rx="146" ry="22" fill="#234D5B"/>

    <!-- Blueprint sheet & rising cream reconstruction blocks on table -->
    <polygon points="154,132 232,124 252,148 172,156" fill="#F6EFE2" stroke="#132238" stroke-width="1.8"/>
    <g stroke="#2D6A74" stroke-width="1.2" opacity="0.7">
      <line x1="168" y1="138" x2="234" y2="132"/>
      <line x1="174" y1="146" x2="240" y2="140"/>
    </g>
    <!-- Rising cream architectural housing blocks -->
    <rect x="184" y="102" width="16" height="32" fill="#F6EFE2" stroke="#132238" stroke-width="2"/>
    <rect x="204" y="92" width="20" height="42" fill="#D9932B" stroke="#132238" stroke-width="2"/>
    <rect x="228" y="106" width="16" height="28" fill="#F6EFE2" stroke="#132238" stroke-width="2"/>

    <!-- Graceful olive branch resting across the right half of the table -->
    <path d="M254 146 Q296 132 344 134" fill="none" stroke="#F6EFE2" stroke-width="3" stroke-linecap="round"/>
    <g fill="#45C486" stroke="#132238" stroke-width="1.4">
      <ellipse cx="276" cy="134" rx="9" ry="4" transform="rotate(-28 276 134)"/>
      <ellipse cx="298" cy="130" rx="9" ry="4" transform="rotate(-18 298 130)"/>
      <ellipse cx="320" cy="129" rx="9" ry="4" transform="rotate(-10 320 129)"/>
      <ellipse cx="288" cy="145" rx="9" ry="4" transform="rotate(24 288 145)"/>
      <ellipse cx="312" cy="143" rx="9" ry="4" transform="rotate(22 312 143)"/>
      <ellipse cx="336" cy="139" rx="9" ry="4" transform="rotate(14 336 139)"/>
    </g>

    <!-- Stylized diplomat seat arcs around table -->
    <g fill="#D9932B" stroke="#132238" stroke-width="1.8">
      <circle cx="88" cy="146" r="9"/>
      <circle cx="116" cy="126" r="8"/>
      <circle cx="372" cy="146" r="9"/>
      <circle cx="346" cy="126" r="8"/>
    </g>
  </g>
</svg>`;
}

export function getVectorArtDataUris() {
  const encode = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`;
  return {
    tech: encode(svgTechCourtroom()),
    sap: encode(svgSapAiRestructure()),
    health: encode(svgWhoHealth()),
    tokyo: encode(svgTokyoDiplomacy()),
  };
}
