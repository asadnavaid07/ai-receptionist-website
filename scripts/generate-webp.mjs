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

// ─── Industry card photos: auto-generate the two responsive widths ───────
// IndustriesSection renders each card photo through a srcSet built by rewriting
// `foo.webp` into `foo-480.webp` / `foo-900.webp`, so a picture dropped into
// public/industries without those two files renders nothing at all. Rather than
// listing every photo in RESIZE_TASKS by hand, derive them: each base file in
// the folder gets its pair, cropped to the card's 3:4 box.
console.log('\nGenerating industry card variants...');
const INDUSTRY_WIDTHS = [
  // The three flagship cards: a 3:4 portrait box.
  { w: 480, h: 640, q: 72, suffix: '-480' },
  { w: 900, h: 1200, q: 74, suffix: '-900' },
  // The secondary nav cards: a 4:3 thumbnail off the same photo.
  { w: 640, h: 480, q: 76, suffix: '-nav' },
];
const industryDir = path.join(publicDir, 'industries');
let industryVariants = 0;

if (fs.existsSync(industryDir)) {
  const bases = fs
    .readdirSync(industryDir)
    .filter((f) => f.endsWith('.webp') && !/-(480|900|nav)\.webp$/.test(f));

  for (const base of bases) {
    for (const v of INDUSTRY_WIDTHS) {
      const dest = path.join(industryDir, base.replace(/\.webp$/, `${v.suffix}.webp`));
      if (fs.existsSync(dest)) continue;
      try {
        // `cover` + `attention` keeps the subject in frame. These are portrait
        // photos of a person at a desk, and the `inside` fit used above would
        // letterbox them instead of filling the card.
        await sharp(path.join(industryDir, base))
          .resize(v.w, v.h, { fit: 'cover', position: 'attention' })
          .webp({ quality: v.q })
          .toFile(dest);
        const kb = Math.round(fs.statSync(dest).size / 1024);
        console.log(`✓ industries/${path.basename(dest)} (${kb} KiB)`);
        industryVariants++;
      } catch (err) {
        console.warn(`⚠ failed industries/${path.basename(dest)}: ${err.message}`);
      }
    }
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

console.log(`\nDone. Resized: ${resized} | Industry: ${industryVariants} | Converted: ${converted} | Skipped: ${skipped}`);
