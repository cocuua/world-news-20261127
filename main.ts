/**
 * World News Visual Edition — Friday, 27 November 2026 (make.fun news-image-20261127).
 * Deterministic Node 22 entrypoint (stdlib only): validates the bundled 1024x1024 editorial
 * image header and size budget (<= 1 MiB) and writes it cleanly to /output/entry.png.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1048576; // 1 MiB gate cap
const ROOT_DIR = fileURLToPath(new URL('.', import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function assertValidImageBuffer(buf: Buffer): void {
  if (buf.byteLength === 0 || buf.byteLength > MAX_BYTES) {
    throw new Error(`Invalid entry.png size: ${buf.byteLength} bytes (limit ${MAX_BYTES})`);
  }
  const isPng =
    buf.byteLength >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47;
  const isJpeg = buf.byteLength >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  if (!isPng && !isJpeg) {
    throw new Error('entry.png must carry a complete PNG or JPEG header');
  }
}

function emitNewsImage(): void {
  const sourcePath = join(ROOT_DIR, 'entry.png');
  const imageBytes = readFileSync(sourcePath);
  assertValidImageBuffer(imageBytes);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'entry.png'), imageBytes);
}

emitNewsImage();
