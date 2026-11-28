/**
 * World News Visual Edition v4 renderer (1024x1024).
 * Pure high-legibility 12-panel illustrated global edition covering Friday, 27 November 2026
 * across all 7 global regions and 12 beats with zero fine-print clutter so every picture,
 * date, headline and key metric reads cleanly even at 300px thumbnail width.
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
  const panelsHtml = data.panels
    .map(
      (p, idx) => `
      <article class="panel ${idx === 0 ? 'lead' : ''}" style="--accent: ${p.accent}">
        <div class="art">
          <img src="${artMap[p.id]}" alt="${escapeHtml(p.title)}" style="object-position: ${p.objPos}" />
          <span class="p-region">${escapeHtml(p.region)}</span>
          <span class="p-metric">${escapeHtml(p.metric)}</span>
        </div>
        <div class="p-body">
          <h2>${escapeHtml(p.title)}</h2>
          <p>${escapeHtml(p.summary)}</p>
        </div>
      </article>`,
    )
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
    padding: 12px 14px 10px;
    display: flex;
    flex-direction: column;
    gap: 9px;
    background: linear-gradient(180deg, #FBF6EC 0%, #EFE4D1 100%);
    border: 4px solid #132238;
  }
  .masthead {
    background: #132238;
    color: #FFFFFF;
    padding: 9px 15px 8px;
    border-bottom: 5px solid #C93B2B;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .m-left { display: flex; flex-direction: column; gap: 1px; }
  .kicker {
    font-size: 11.5px;
    font-weight: 800;
    letter-spacing: 1.9px;
    color: #F0B64D;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .date-main {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 37px;
    font-weight: 900;
    letter-spacing: 0.4px;
    line-height: 1.02;
    color: #FFFFFF;
    white-space: nowrap;
  }
  .m-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
    flex-shrink: 0;
  }
  .m-badge {
    background: #C93B2B;
    color: #FFFFFF;
    font-size: 13px;
    font-weight: 900;
    letter-spacing: 1.4px;
    padding: 4px 11px;
    border-radius: 2px;
    white-space: nowrap;
  }
  .m-sub {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.6px;
    color: #E2D3B8;
    white-space: nowrap;
  }

  /* 3x4 = 12 spacious illustrated cards with subtle lead-row emphasis */
  .grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: 1.07fr 1fr 1fr 1fr;
    gap: 9px 10px;
    min-height: 0;
  }
  .panel {
    background: #FFFDF8;
    border: 2px solid #132238;
    box-shadow: 2.5px 2.5px 0 rgba(19, 34, 56, 0.88);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .panel.lead {
    border-color: #C93B2B;
    box-shadow: 2.5px 2.5px 0 #C93B2B;
  }
  .art {
    position: relative;
    height: 127px;
    overflow: hidden;
    border-bottom: 3px solid var(--accent);
    background: #132238;
  }
  .panel:nth-child(-n+3) .art {
    height: 138px;
  }
  .art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .p-region {
    position: absolute;
    left: 6px;
    top: 6px;
    background: rgba(19, 34, 56, 0.94);
    color: #F8F2E7;
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 0.7px;
    padding: 2.5px 7px;
    border-left: 3.5px solid var(--accent);
    text-transform: uppercase;
  }
  .p-metric {
    position: absolute;
    right: 6px;
    bottom: 6px;
    background: var(--accent);
    color: #FFFFFF;
    font-size: 12px;
    font-weight: 900;
    letter-spacing: 0.4px;
    padding: 2.5px 8px;
    box-shadow: 2px 2px 0 rgba(19, 34, 56, 0.9);
  }
  .p-body {
    padding: 6px 9px 7px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
    flex: 1;
  }
  .p-body h2 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 18px;
    font-weight: 900;
    line-height: 1.06;
    letter-spacing: -0.2px;
    color: #0B1726;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .panel.lead .p-body h2 {
    color: #A62317;
  }
  .p-body p {
    font-size: 13.2px;
    font-weight: 600;
    line-height: 1.22;
    color: #1C2B3D;
  }
  .footer-strip {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 2px solid #132238;
    padding-top: 4px;
    font-size: 10.8px;
    font-weight: 800;
    letter-spacing: 0.8px;
    color: #26364A;
    text-transform: uppercase;
  }
  .footer-strip strong {
    color: #C93B2B;
  }
  .dots { display: flex; gap: 9px; align-items: center; }
  .dot-tag { display: inline-flex; align-items: center; gap: 4px; }
  .dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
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
        <span class="m-badge">${escapeHtml(data.metaBadge)}</span>
        <span class="m-sub">${escapeHtml(data.metaSub)}</span>
      </div>
    </header>

    <section class="grid">
      ${panelsHtml}
    </section>

    <footer class="footer-strip">
      <span><strong>FRIDAY, 27 NOVEMBER 2026</strong> · VERIFIED GLOBAL EDITION</span>
      <span class="dots">
        <span class="dot-tag"><i class="dot" style="background:#C93B2B"></i>MIDEAST</span>
        <span class="dot-tag"><i class="dot" style="background:#B84724"></i>EUROPE</span>
        <span class="dot-tag"><i class="dot" style="background:#1E5B70"></i>AMERICAS</span>
        <span class="dot-tag"><i class="dot" style="background:#5A3D7A"></i>ASIA</span>
        <span class="dot-tag"><i class="dot" style="background:#A63C2B"></i>AFRICA</span>
        <span class="dot-tag"><i class="dot" style="background:#237356"></i>HEALTH</span>
        <span class="dot-tag"><i class="dot" style="background:#2B6678"></i>SPACE</span>
      </span>
    </footer>
  </main>
</body>
</html>`;
}

export function renderEdition(artPaths, outPngPath, scratchDir) {
  const data = JSON.parse(fs.readFileSync(path.join(HERE, 'stories.json'), 'utf8'));
  const vectorArt = getVectorArtDataUris();
  const artMap = {};
  for (const p of data.panels) {
    artMap[p.id] = artPaths[p.id] ? toDataUri(artPaths[p.id]) : vectorArt[p.id];
  }
  const html = buildFrontPageHtml(data, artMap);
  const htmlPath = path.join(scratchDir, 'edition-v4-20261127.html');
  fs.writeFileSync(htmlPath, html, 'utf8');

  const rawPng = path.join(scratchDir, 'edition-v4-raw.png');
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
  console.log(`Rendered v4 raw 1024x1024 PNG: ${rawSize} bytes (${(rawSize / 1024).toFixed(1)} KiB)`);

  const thumbPath = path.join(scratchDir, 'edition-v4-thumb-300.png');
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
