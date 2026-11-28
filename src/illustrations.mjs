/**
 * Unified 5-color risograph editorial SVG illustrations matching the navy (#132238),
 * warm cream (#F6EFE2), vermilion (#C93B2B), amber gold (#D9932B), and slate teal (#2D6A74)
 * printmaking palette of the lead news artwork.
 * Features a museum-grade cartographic World News Heatmap pinning 27 November 2026's
 * flashpoints across all 7 global regions.
 */

const RISO_GRAIN_DEFS = `
  <defs>
    <filter id="risoGrain" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.07  0 0 0 0 0.13  0 0 0 0 0.22  0 0 0 0.08 0" in="noise" result="tint"/>
      <feBlend mode="multiply" in="SourceGraphic" in2="tint"/>
    </filter>
    <radialGradient id="oceanGlow" cx="52%" cy="46%" r="65%">
      <stop offset="0%" stop-color="#224D61"/>
      <stop offset="100%" stop-color="#112036"/>
    </radialGradient>
  </defs>
`;

/** Cartographic World News Heatmap (460x180) showing 27 Nov 2026 global coverage across 7 regions */
export function svgWorldNewsMap() {
  const pins = [
    { x: 86, y: 66, c: '#48A8C4', r: 6 },   // San Jose / US Tech & Cloud
    { x: 112, y: 64, c: '#48A8C4', r: 4.5 }, // US East Coast Storm
    { x: 132, y: 112, c: '#45C486', r: 5 },  // Venezuela / Ecuador
    { x: 226, y: 50, c: '#E6683C', r: 6.5 }, // Europe / Germany SAP / IISS
    { x: 254, y: 54, c: '#E6683C', r: 5 },   // Ukraine / Black Sea
    { x: 266, y: 82, c: '#C93B2B', r: 7.5 }, // Persian Gulf / Kuwait / Iran (Main hotspot)
    { x: 244, y: 108, c: '#45C486', r: 6 },  // Sudan / Horn of Africa
    { x: 332, y: 84, c: '#D9932B', r: 5 },   // India / China Tariffs
    { x: 382, y: 66, c: '#9B6BD1', r: 6 },   // Tokyo Gaza Talks
    { x: 406, y: 40, c: '#D9932B', r: 4.5 }, // Kamchatka Volcano
    { x: 386, y: 132, c: '#D9932B', r: 4.5 }, // Australia COP31
  ];

  const pinMarkup = pins
    .map(
      (p) => `
      <circle cx="${p.x}" cy="${p.y}" r="${p.r * 2.1}" fill="${p.c}" opacity="0.25"/>
      <circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="${p.c}" stroke="#F6EFE2" stroke-width="1.6"/>
      <circle cx="${p.x}" cy="${p.y}" r="2" fill="#FFFFFF"/>`,
    )
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 180" width="460" height="180">
  ${RISO_GRAIN_DEFS}
  <g filter="url(#risoGrain)">
    <rect width="460" height="180" fill="url(#oceanGlow)"/>
    <!-- Subtle vintage cartographic graticule -->
    <g stroke="#F6EFE2" stroke-width="0.7" opacity="0.16">
      <line x1="0" y1="36" x2="460" y2="36"/>
      <line x1="0" y1="72" x2="460" y2="72"/>
      <line x1="0" y1="108" x2="460" y2="108"/>
      <line x1="0" y1="144" x2="460" y2="144"/>
      <line x1="76" y1="0" x2="76" y2="180"/>
      <line x1="152" y1="0" x2="152" y2="180"/>
      <line x1="230" y1="0" x2="230" y2="180"/>
      <line x1="308" y1="0" x2="308" y2="180"/>
      <line x1="384" y1="0" x2="384" y2="180"/>
    </g>
    <!-- Equator dashed line -->
    <line x1="0" y1="104" x2="460" y2="104" stroke="#F0B64D" stroke-width="1" stroke-dasharray="4 4" opacity="0.4"/>

    <!-- Stylized vintage editorial continent silhouettes -->
    <g fill="#E8D8B8" stroke="#132238" stroke-width="1.4">
      <!-- North America -->
      <path d="M36 30 L74 22 L126 26 L138 44 L124 62 L108 78 L96 88 L88 94 L76 84 L62 66 L48 52 Z"/>
      <!-- Greenland -->
      <path d="M148 16 L176 14 L182 30 L164 38 L150 30 Z"/>
      <!-- South America -->
      <path d="M114 96 L142 98 L162 118 L152 146 L134 166 L124 162 L120 132 L110 112 Z"/>
      <!-- Europe -->
      <path d="M202 30 L236 22 L262 28 L266 48 L248 60 L224 62 L204 54 L198 42 Z"/>
      <!-- Africa -->
      <path d="M198 68 L236 66 L260 80 L268 106 L252 142 L234 156 L220 144 L212 114 L194 94 Z"/>
      <!-- Asia & Middle East -->
      <path d="M262 28 L334 22 L396 30 L418 46 L396 66 L376 76 L354 92 L326 98 L302 88 L274 90 L258 76 L262 52 Z"/>
      <!-- Japan & SE Asia islands -->
      <path d="M380 58 L390 62 L386 74 L378 70 Z"/>
      <path d="M350 102 L372 106 L370 114 L348 110 Z"/>
      <!-- Australia -->
      <path d="M356 122 L396 118 L412 134 L402 152 L370 150 L354 138 Z"/>
    </g>

    <!-- Connecting geopolitical & trade arcs across the globe -->
    <g fill="none" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.72">
      <path d="M86 66 Q176 26 266 82" stroke="#F0B64D"/>
      <path d="M226 50 Q246 64 266 82" stroke="#C93B2B"/>
      <path d="M266 82 Q328 60 382 66" stroke="#9B6BD1"/>
      <path d="M132 112 Q196 128 266 82" stroke="#45C486"/>
      <path d="M112 64 Q224 94 332 84" stroke="#48A8C4"/>
    </g>

    <!-- Orbital satellite arc representing SpaceX Starmind / Space news -->
    <ellipse cx="230" cy="90" rx="208" ry="64" fill="none" stroke="#F0B64D" stroke-width="1" stroke-dasharray="2 5" opacity="0.48" transform="rotate(-8 230 90)"/>
    <rect x="424" y="58" width="8" height="4" fill="#F0B64D" transform="rotate(-18 428 60)"/>

    <!-- Regional flashpoint pins -->
    ${pinMarkup}

    <!-- Minimalist vintage compass rose bottom-left -->
    <g transform="translate(36 146)" stroke="#F0B64D" stroke-width="1.2" fill="none" opacity="0.82">
      <circle cx="0" cy="0" r="13"/>
      <polygon points="0,-12 3,-3 0,-5 -3,-3" fill="#C93B2B" stroke="none"/>
      <polygon points="0,12 3,3 0,5 -3,3" fill="#F6EFE2" stroke="none"/>
      <line x1="-11" y1="0" x2="11" y2="0"/>
    </g>
  </g>
</svg>`;
}

export function getVectorArtDataUris() {
  const encode = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`;
  return {
    worldmap: encode(svgWorldNewsMap()),
  };
}
