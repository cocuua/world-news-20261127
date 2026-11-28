/**
 * World News Visual Edition renderer (1024x1024).
 * Reads src/stories.json and the 6 editorial illustrations, composes a crisp
 * Economist/Monocle-inspired front-page digest HTML, captures 1024x1024 via headless Chrome,
 * and encodes a clean <= 1 MiB image (PNG or high-quality JPEG stored as entry.png).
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
  const cardsHtml = data.stories
    .map((story, idx) => {
      const artUri = artMap[story.id];
      const featuredClass = story.featured ? 'card featured' : 'card';
      const objPos = story.id === 'gulf' ? 'center 26%' : story.id === 'tech' ? 'center 60%' : 'center center';
      return `
        <article class="${featuredClass}" style="--accent: ${story.accent}">
          <div class="art-frame">
            <img src="${artUri}" alt="${escapeHtml(story.headline)}" style="object-position: ${objPos}" />
            <span class="region-pill">${escapeHtml(story.region)}</span>
            <span class="metric-pill">${escapeHtml(story.badge)}</span>
            <span class="num-pill">0${idx + 1}</span>
          </div>
          <div class="copy">
            <h2>${escapeHtml(story.headline)}</h2>
            <p>${escapeHtml(story.summary)}</p>
          </div>
        </article>`;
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
    padding: 16px 18px 14px;
    display: flex;
    flex-direction: column;
    gap: 11px;
    background:
      radial-gradient(circle at 12% 8%, rgba(217, 147, 43, 0.08), transparent 42%),
      linear-gradient(180deg, #F8F2E7 0%, #EFE5D3 100%);
    border: 4px solid #132238;
  }
  .masthead {
    background: #132238;
    color: #F8F2E7;
    padding: 11px 18px 10px;
    border-bottom: 5px solid #C93B2B;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
  }
  .masthead-left {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .kicker {
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 2.6px;
    color: #F0B64D;
    text-transform: uppercase;
  }
  .date-main {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 38px;
    font-weight: 900;
    letter-spacing: 0.6px;
    line-height: 1.02;
    color: #FFFFFF;
  }
  .masthead-right {
    text-align: right;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
  }
  .edition-badge {
    background: #C93B2B;
    color: #FFFFFF;
    font-size: 13px;
    font-weight: 900;
    letter-spacing: 1.8px;
    padding: 5px 11px;
    border-radius: 2px;
    text-transform: uppercase;
  }
  .sub-meta {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.9px;
    color: #D9C9AF;
  }
  .grid {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: repeat(3, 1fr);
    gap: 11px 13px;
    min-height: 0;
  }
  .card {
    background: #FCF8F0;
    border: 2px solid #132238;
    box-shadow: 3px 3px 0 #132238;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
  }
  .card.featured {
    border-color: #C93B2B;
    box-shadow: 3px 3px 0 #C93B2B;
    background: #FFFDF8;
  }
  .art-frame {
    position: relative;
    width: 100%;
    height: 170px;
    overflow: hidden;
    border-bottom: 3px solid var(--accent);
    background: #132238;
  }
  .art-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .region-pill {
    position: absolute;
    left: 8px;
    top: 8px;
    background: rgba(19, 34, 56, 0.94);
    color: #F8F2E7;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1px;
    padding: 3px 8px;
    border-left: 4px solid var(--accent);
    text-transform: uppercase;
  }
  .metric-pill {
    position: absolute;
    right: 8px;
    bottom: 8px;
    background: var(--accent);
    color: #FFFFFF;
    font-size: 14px;
    font-weight: 900;
    letter-spacing: 0.5px;
    padding: 3px 10px;
    box-shadow: 2px 2px 0 rgba(19, 34, 56, 0.9);
  }
  .num-pill {
    position: absolute;
    right: 8px;
    top: 8px;
    background: rgba(248, 242, 231, 0.94);
    color: #132238;
    font-family: Georgia, serif;
    font-size: 12px;
    font-weight: 900;
    padding: 2px 6px;
    border: 1.5px solid #132238;
  }
  .copy {
    padding: 7px 12px 8px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
    flex: 1;
  }
  .copy h2 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 23.5px;
    font-weight: 900;
    line-height: 1.06;
    letter-spacing: -0.25px;
    color: #132238;
  }
  .card.featured .copy h2 {
    color: #A62317;
  }
  .copy p {
    font-size: 15.2px;
    font-weight: 600;
    line-height: 1.22;
    color: #1D2B3D;
  }
  .footer-strip {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 2px solid #132238;
    padding-top: 5px;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    color: #364559;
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
      <div class="masthead-left">
        <span class="kicker">${escapeHtml(data.editionTitle)}</span>
        <h1 class="date-main">${escapeHtml(data.dateDisplay)}</h1>
      </div>
      <div class="masthead-right">
        <span class="edition-badge">GLOBAL WORLD NEWS</span>
        <span class="sub-meta">MIDDLE EAST · EUROPE · US · ASIA · HEALTH</span>
      </div>
    </header>
    <section class="grid">
      ${cardsHtml}
    </section>
    <footer class="footer-strip">
      <span><strong>WORLD DIGEST</strong> · EVENTS REPORTED ON 27 NOVEMBER 2026</span>
      <span>6 REGIONS · ENERGY · SECURITY · TECH · AI · HEALTH · DIPLOMACY</span>
    </footer>
  </main>
</body>
</html>`;
}

export function renderEdition(artPaths, outPngPath, scratchDir) {
  const data = JSON.parse(fs.readFileSync(path.join(HERE, 'stories.json'), 'utf8'));
  const vectorArt = getVectorArtDataUris();
  const artMap = {};
  for (const story of data.stories) {
    artMap[story.id] = artPaths[story.id] ? toDataUri(artPaths[story.id]) : vectorArt[story.id];
  }
  const html = buildFrontPageHtml(data, artMap);
  const htmlPath = path.join(scratchDir, 'edition-20261127.html');
  fs.writeFileSync(htmlPath, html, 'utf8');

  const rawPng = path.join(scratchDir, 'edition-raw.png');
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
  console.log(`Rendered raw 1024x1024 PNG: ${rawSize} bytes (${(rawSize / 1024).toFixed(1)} KiB)`);

  // Also emit a 300x300 thumbnail preview in scratchDir for legibility audit
  const thumbPath = path.join(scratchDir, 'edition-thumb-300.png');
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

  // 如果无损 PNG 超过 1 MiB，以高质量 JPEG (Q92) 编码保存为 entry.png（规则明确允许）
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
