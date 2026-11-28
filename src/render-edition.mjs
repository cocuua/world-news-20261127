/**
 * World News Visual Edition v2 renderer (1024x1024).
 * Combines 4 unified editorial visuals (Persian Gulf blockade, European security,
 * Silicon Valley & Cyber standoff, and a 7-region Global News Heatmap) with a crisp
 * 6-region / 18-story newspaper-grade World Ledger legible even at 300px width.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getVectorArtDataUris } from './illustrations.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

function toDataUri(filePath) {
  const buf = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : 'image/jpeg';
  return `data:${mime};base64,${buf.toString('base64')}`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function buildFrontPageHtml(data, artMap) {
  const visualsHtml = data.heroVisuals
    .map(
      (v) => `
      <figure class="visual-card" style="--accent: ${v.accent}">
        <div class="visual-media">
          <img src="${artMap[v.id]}" alt="${escapeHtml(v.tag)}" style="object-position: ${v.objPos}" />
          <span class="v-tag">${escapeHtml(v.tag)}</span>
          <span class="v-metric">${escapeHtml(v.metric)}</span>
        </div>
        <figcaption class="v-cap">${escapeHtml(v.caption)}</figcaption>
      </figure>`,
    )
    .join('\n');

  const sectionsHtml = data.sections
    .map((sec) => {
      const itemsHtml = sec.items
        .map(
          (item) =>
            `<li><strong>${escapeHtml(item.lead)}</strong> ${escapeHtml(item.text)}</li>`,
        )
        .join('\n');
      const regionCodeMap = {
        mideast: 'MENA',
        europe: 'EUR · UKR',
        americas: 'US · CYBER',
        asia: 'APAC',
        africa: 'AFR · LATAM',
        global: 'WORLD',
      };
      return `
      <section class="ledger-box" style="--accent: ${sec.accent}">
        <header class="ledger-head">
          <span>${escapeHtml(sec.title)}</span>
          <span class="head-code">${regionCodeMap[sec.id] || ''}</span>
        </header>
        <ul class="ledger-list">
          ${itemsHtml}
        </ul>
      </section>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F4EDE0;
    color: #132238;
    font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 13px 15px 11px;
    display: flex;
    flex-direction: column;
    gap: 9px;
    background: linear-gradient(180deg, #FBF6EC 0%, #EFE4D1 100%);
    border: 4px solid #132238;
  }
  .masthead {
    background: #132238;
    color: #FFFFFF;
    padding: 9px 16px 8px;
    border-bottom: 5px solid #C93B2B;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .m-left {
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .kicker {
    font-size: 11.5px;
    font-weight: 800;
    letter-spacing: 2.3px;
    color: #F0B64D;
    text-transform: uppercase;
  }
  .date-main {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 37px;
    font-weight: 900;
    letter-spacing: 0.5px;
    line-height: 1.02;
    color: #FFFFFF;
  }
  .m-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
  }
  .badge-global {
    background: #C93B2B;
    color: #FFFFFF;
    font-size: 13px;
    font-weight: 900;
    letter-spacing: 1.6px;
    padding: 4px 10px;
    border-radius: 2px;
  }
  .m-meta {
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.8px;
    color: #E2D3B8;
  }

  /* TOP HALF: 2x2 unified editorial art gallery */
  .gallery {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 9px 11px;
    height: 418px;
  }
  .visual-card {
    background: #132238;
    border: 2px solid #132238;
    box-shadow: 2px 2px 0 #132238;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .visual-media {
    position: relative;
    flex: 1;
    overflow: hidden;
    border-bottom: 3px solid var(--accent);
    background: #132238;
  }
  .visual-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .v-tag {
    position: absolute;
    left: 7px;
    top: 7px;
    background: rgba(19, 34, 56, 0.94);
    color: #F8F2E7;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.9px;
    padding: 3px 8px;
    border-left: 4px solid var(--accent);
  }
  .v-metric {
    position: absolute;
    right: 7px;
    bottom: 7px;
    background: var(--accent);
    color: #FFFFFF;
    font-size: 13px;
    font-weight: 900;
    letter-spacing: 0.4px;
    padding: 3px 9px;
    box-shadow: 2px 2px 0 rgba(19, 34, 56, 0.9);
  }
  .v-cap {
    background: #FFFDF8;
    color: #132238;
    font-size: 13px;
    font-weight: 800;
    line-height: 1.18;
    padding: 5px 9px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* BOTTOM HALF: 3x2 crisp 18-story world dispatch ledger */
  .ledger-grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 9px 10px;
    min-height: 0;
  }
  .ledger-box {
    background: #FCF8F0;
    border: 2px solid #132238;
    box-shadow: 2px 2px 0 rgba(19, 34, 56, 0.85);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .ledger-head {
    background: var(--accent);
    color: #FFFFFF;
    font-size: 12.5px;
    font-weight: 900;
    letter-spacing: 0.9px;
    padding: 5px 9px;
    text-transform: uppercase;
    border-bottom: 2px solid #132238;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .head-code {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.8px;
    opacity: 0.88;
    background: rgba(19, 34, 56, 0.34);
    padding: 1px 5px;
    border-radius: 2px;
  }
  .ledger-list {
    list-style: none;
    padding: 6px 9px 7px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 5px;
    flex: 1;
  }
  .ledger-list li {
    font-size: 12.9px;
    line-height: 1.22;
    color: #1A283A;
    font-weight: 600;
    padding-left: 8px;
    border-left: 3px solid var(--accent);
  }
  .ledger-list li strong {
    color: #091424;
    font-weight: 900;
  }

  .footer-strip {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 2px solid #132238;
    padding-top: 4px;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.9px;
    color: #2E3D52;
    text-transform: uppercase;
  }
  .footer-strip strong {
    color: #C93B2B;
  }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="m-left">
        <span class="kicker">${escapeHtml(data.editionTitle)}</span>
        <h1 class="date-main">${escapeHtml(data.dateDisplay)}</h1>
      </div>
      <div class="m-right">
        <span class="badge-global">WORLD NEWS EDITION</span>
        <span class="m-meta">${escapeHtml(data.metaRight)}</span>
      </div>
    </header>

    <section class="gallery">
      ${visualsHtml}
    </section>

    <section class="ledger-grid">
      ${sectionsHtml}
    </section>

    <footer class="footer-strip">
      <span><strong>FRIDAY, 27 NOVEMBER 2026</strong> · FACT-CHECKED GLOBAL DIGEST</span>
      <span>CONFLICT · ENERGY · SECURITY · CYBER · TECH · TRADE · CLIMATE · HEALTH · DIPLOMACY</span>
    </footer>
  </main>
</body>
</html>`;
}

export function renderEdition(artPaths, outPngPath, scratchDir) {
  const data = JSON.parse(fs.readFileSync(path.join(HERE, 'stories.json'), 'utf8'));
  const vectorArt = getVectorArtDataUris();
  const artMap = {};
  for (const v of data.heroVisuals) {
    artMap[v.id] = artPaths[v.id] ? toDataUri(artPaths[v.id]) : vectorArt[v.id];
  }
  const html = buildFrontPageHtml(data, artMap);
  const htmlPath = path.join(scratchDir, 'edition-v2-20261127.html');
  fs.writeFileSync(htmlPath, html, 'utf8');

  const rawPng = path.join(scratchDir, 'edition-v2-raw.png');
  const res = spawnSync(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=1024,1024',
      '--virtual-time-budget=1500',
      `--screenshot=${rawPng}`,
      `file:///${htmlPath.replaceAll('\\', '/')}`,
    ],
    { encoding: 'utf8', timeout: 25000 },
  );
  if (res.status !== 0) {
    throw new Error(`Chrome render failed: ${res.stderr}`);
  }
  const rawSize = fs.statSync(rawPng).size;
  console.log(`Rendered v2 raw 1024x1024 PNG: ${rawSize} bytes (${(rawSize / 1024).toFixed(1)} KiB)`);

  // Emit 300x300 thumbnail preview for legibility audit
  const thumbPath = path.join(scratchDir, 'edition-v2-thumb-300.png');
  const thumbPs = `
Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Image]::FromFile('${rawPng.replaceAll("'", "''")}')
$bmp = New-Object System.Drawing.Bitmap(300, 300)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.DrawImage($src, 0, 0, 300, 300)
$bmp.Save('${thumbPath.replaceAll("'", "''")}', [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose(); $src.Dispose()
`;
  spawnSync('powershell', ['-NoProfile', '-Command', thumbPs], { encoding: 'utf8' });

  if (rawSize <= 1024 * 1024) {
    fs.copyFileSync(rawPng, outPngPath);
    return { format: 'png', bytes: rawSize };
  }

  const psScript = `
Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile('${rawPng.replaceAll("'", "''")}')
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 92L)
$img.Save('${outPngPath.replaceAll("'", "''")}', $codec, $encParams)
$img.Dispose()
`;
  const conv = spawnSync('powershell', ['-NoProfile', '-Command', psScript], { encoding: 'utf8' });
  if (conv.status !== 0) {
    throw new Error(`JPEG conversion failed: ${conv.stderr}`);
  }
  const finalSize = fs.statSync(outPngPath).size;
  console.log(`Encoded crisp Q92 JPEG as entry.png: ${finalSize} bytes (${(finalSize / 1024).toFixed(1)} KiB)`);
  return { format: 'jpeg', bytes: finalSize };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const scratchDir = process.argv[2] || path.join(REPO, 'out');
  fs.mkdirSync(scratchDir, { recursive: true });
  const artPaths = {
    gulf: path.join(REPO, 'assets', 'gulf.jpg'),
    europe: path.join(REPO, 'assets', 'europe.jpg'),
    tech: path.join(REPO, 'assets', 'tech.jpg'),
  };
  const result = renderEdition(artPaths, path.join(REPO, 'entry.png'), scratchDir);
  console.log('FINAL:', result);
}
