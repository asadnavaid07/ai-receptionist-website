import sharp from 'sharp';
import { glob } from 'glob';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '..', 'public');

// ─── Custom resized variants ──────────────────────────────────────────────────
// These produce display-size-matched files that are NOT 1:1 with a PNG source.
const RESIZE_TASKS = [
  // Newhero hero image: displayed 462x662 (1x)
  { src: 'assets/new.png',       dest: 'assets/new-hero.webp',        w: 462,  h: 662,  q: 80 },
  // Avatar images: displayed 54x54 → 2x = 108x108
  { src: 'assets/1.png',         dest: 'assets/1-sm.webp',            w: 108,  h: 108,  q: 82 },
  { src: 'assets/2.png',         dest: 'assets/2-sm.webp',            w: 108,  h: 108,  q: 82 },
  { src: 'assets/3.png',         dest: 'assets/3-sm.webp',            w: 108,  h: 108,  q: 82 },
  { src: 'assets/4.png',         dest: 'assets/4-sm.webp',            w: 108,  h: 108,  q: 82 },
  { src: 'assets/5.png',         dest: 'assets/5-sm.webp',            w: 108,  h: 108,  q: 82 },
  // Character icon: displayed 105x105 → 2x = 210x210
  { src: 'assets/6.png',         dest: 'assets/6-sm.webp',            w: 210,  h: 210,  q: 82 },
  // Phone icon: displayed 121x121 → 2x = 242x242
  { src: 'assets/phone-icon.png',dest: 'assets/phone-icon-sm.webp',   w: 242,  h: 242,  q: 82 },
  // Badge icon: displayed 36x36 → 2x = 72x72
  { src: 'assets/qvvqqvq.png',   dest: 'assets/qvvqqvq-sm.webp',      w: 72,   h: 72,   q: 82 },
  // waves5: displayed 294x165 (1x) and 2x
  { src: 'New/waves5.png',       dest: 'New/waves5.webp',             w: 294,  h: 165,  q: 75 },
  { src: 'New/waves5.png',       dest: 'New/waves5-2x.webp',          w: 588,  h: 330,  q: 72 },
  // rings: displayed 350x350 (1x) and 2x
  { src: 'New/rings.png',        dest: 'New/rings.webp',              w: 350,  h: 350,  q: 78 },
  { src: 'New/rings.png',        dest: 'New/rings-2x.webp',           w: 700,  h: 700,  q: 65 },
  // shortwaves: displayed 112x62 → 2x = 224x124
  { src: 'New/shortwaves.png',   dest: 'New/shortwaves.webp',         w: 224,  h: 124,  q: 78 },
];

// ─── Run resize tasks ─────────────────────────────────────────────────────────
console.log('Generating resized WebP variants...');
let resized = 0;
for (const t of RESIZE_TASKS) {
  const srcPath  = path.join(publicDir, t.src);
  const destPath = path.join(publicDir, t.dest);
  if (!fs.existsSync(srcPath)) {
    console.warn(`⚠ source not found: ${t.src}`);
    continue;
  }
  try {
    await sharp(srcPath)
      .resize(t.w, t.h, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: t.q })
      .toFile(destPath);
    const kb = Math.round(fs.statSync(destPath).size / 1024);
    console.log(`✓ ${t.dest} (${kb} KiB)`);
    resized++;
  } catch (err) {
    console.warn(`⚠ failed ${t.dest}: ${err.message}`);
  }
}

// ─── Convert remaining PNG/JPG → WebP (full-size, skip if exists) ─────────────
console.log('\nConverting remaining images to WebP...');
const images = await glob('**/*.{png,jpg,jpeg}', {
  cwd: publicDir,
  absolute: true,
  ignore: ['**/*.webp'],
});

let converted = 0;
let skipped = 0;

for (const imgPath of images) {
  const webpPath = imgPath.replace(/\.(png|jpg|jpeg)$/i, '.webp');
  if (fs.existsSync(webpPath)) { skipped++; continue; }
  try {
    await sharp(imgPath).webp({ quality: 82 }).toFile(webpPath);
    const origSize = fs.statSync(imgPath).size;
    const webpSize = fs.statSync(webpPath).size;
    const saving   = Math.round((1 - webpSize / origSize) * 100);
    console.log(`✓ ${path.relative(publicDir, imgPath)} → .webp  (${saving}% smaller)`);
    converted++;
  } catch (err) {
    console.warn(`⚠ skipped ${path.relative(publicDir, imgPath)}: ${err.message}`);
  }
}

console.log(`\nDone. Resized: ${resized} | Converted: ${converted} | Skipped: ${skipped}`);
