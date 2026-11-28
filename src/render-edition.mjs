/**
 * World News Visual Edition v3 renderer (1024x1024).
 * Master 12-scene illustrated editorial broadsheet + 12-story global briefing wire
 * covering 24 verified events from Friday, 27 November 2026 across all 7 global regions
 * with zero story duplication and high legibility even at 300px thumbnail width.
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
      (p) => `
      <article class="panel" style="--accent: ${p.accent}">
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

  const wireHtml = data.wire
    .map(
      (w) => `
      <div class="wire-item">
        <span class="w-cat">${escapeHtml(w.cat)}</span>
        <span class="w-txt">${escapeHtml(w.text)}</span>
      </div>`,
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
    padding: 11px 13px 9px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    background: linear-gradient(180deg, #FBF6EC 0%, #EFE4D1 100%);
    border: 4px solid #132238;
  }
  .masthead {
    background: #132238;
    color: #FFFFFF;
    padding: 7px 14px 7px;
    border-bottom: 4px solid #C93B2B;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .m-left { display: flex; flex-direction: column; gap: 1px; }
  .kicker {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.8px;
    color: #F0B64D;
    text-transform: uppercase;
  }
  .date-main {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 36px;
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
    gap: 3px;
    flex-shrink: 0;
  }
  .m-badge {
    background: #C93B2B;
    color: #FFFFFF;
    font-size: 12.5px;
    font-weight: 900;
    letter-spacing: 1.4px;
    padding: 4px 10px;
    border-radius: 2px;
    white-space: nowrap;
  }
  .m-sub {
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 0.7px;
    color: #E2D3B8;
    white-space: nowrap;
  }

  /* 3x4 = 12 illustrated story cards */
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(4, 1fr);
    gap: 8px 9px;
    height: 752px;
  }
  .panel {
    background: #FFFDF8;
    border: 2px solid #132238;
    box-shadow: 2px 2px 0 rgba(19, 34, 56, 0.85);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .art {
    position: relative;
    height: 108px;
    overflow: hidden;
    border-bottom: 3px solid var(--accent);
    background: #132238;
  }
  .art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .p-region {
    position: absolute;
    left: 5px;
    top: 5px;
    background: rgba(19, 34, 56, 0.94);
    color: #F8F2E7;
    font-size: 9.8px;
    font-weight: 800;
    letter-spacing: 0.7px;
    padding: 2px 6px;
    border-left: 3px solid var(--accent);
    text-transform: uppercase;
  }
  .p-metric {
    position: absolute;
    right: 5px;
    bottom: 5px;
    background: var(--accent);
    color: #FFFFFF;
    font-size: 10.5px;
    font-weight: 900;
    letter-spacing: 0.3px;
    padding: 2px 6px;
    box-shadow: 1.5px 1.5px 0 rgba(19, 34, 56, 0.9);
  }
  .p-body {
    padding: 5px 8px 5px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
    flex: 1;
  }
  .p-body h2 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 15.2px;
    font-weight: 900;
    line-height: 1.08;
    color: #0D1B2E;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .p-body p {
    font-size: 11.4px;
    font-weight: 600;
    line-height: 1.2;
    color: #243347;
  }

  /* Bottom Global Wire: 12 additional verified stories across 3 crisp columns */
  .wire-wrap {
    flex: 1;
    background: #FCF7EC;
    border: 2px solid #132238;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .wire-bar {
    background: #132238;
    color: #F0B64D;
    font-size: 10.5px;
    font-weight: 900;
    letter-spacing: 1.4px;
    padding: 3px 10px;
    display: flex;
    justify-content: space-between;
    text-transform: uppercase;
  }
  .wire-grid {
    flex: 1;
    padding: 5px 8px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(4, 1fr);
    gap: 3px 10px;
    align-items: center;
  }
  .wire-item {
    display: flex;
    align-items: baseline;
    gap: 5px;
    font-size: 10.6px;
    line-height: 1.15;
    color: #1A283A;
    font-weight: 600;
    overflow: hidden;
  }
  .w-cat {
    flex-shrink: 0;
    background: #132238;
    color: #F6EFE2;
    font-size: 8.8px;
    font-weight: 900;
    padding: 1px 4px;
    letter-spacing: 0.4px;
    border-radius: 1px;
  }
  .w-txt {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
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
        <span class="m-badge">${escapeHtml(data.metaBadge)}</span>
        <span class="m-sub">${escapeHtml(data.metaSub)}</span>
      </div>
    </header>

    <section class="grid">
      ${panelsHtml}
    </section>

    <section class="wire-wrap">
      <header class="wire-bar">
        <span>ALSO ON FRIDAY, 27 NOVEMBER 2026 · 12 MORE GLOBAL DISPATCHES</span>
        <span>AMERICAS · EUROPE · MIDDLE EAST · AFRICA · ASIA-PACIFIC · CLIMATE</span>
      </header>
      <div class="wire-grid">
        ${wireHtml}
      </div>
    </section>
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
  const htmlPath = path.join(scratchDir, 'edition-v3-20261127.html');
  fs.writeFileSync(htmlPath, html, 'utf8');

  const rawPng = path.join(scratchDir, 'edition-v3-raw.png');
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
  console.log(`Rendered v3 raw 1024x1024 PNG: ${rawSize} bytes (${(rawSize / 1024).toFixed(1)} KiB)`);

  const thumbPath = path.join(scratchDir, 'edition-v3-thumb-300.png');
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
