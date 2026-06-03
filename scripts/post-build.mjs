#!/usr/bin/env node
/**
 * Post-build optimization script
 * Removes PNG files from dist ONLY when a WebP equivalent exists in the same directory.
 * Preserves PNGs that have no WebP counterpart (e.g. many BlogPictures).
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.join(__dirname, '../dist');

function removePngsWithWebpEquivalent(directory) {
  const removed = [];
  const kept = [];

  try {
    const files = fs.readdirSync(directory, { recursive: true });

    files.forEach(file => {
      if (!/\.png$/i.test(file)) return;

      const filePath = path.join(directory, file);
      if (!fs.statSync(filePath).isFile()) return;

      // Check if a .webp version exists alongside it
      const webpPath = filePath.replace(/\.png$/i, '.webp');
      if (fs.existsSync(webpPath)) {
        fs.unlinkSync(filePath);
        removed.push(file);
      } else {
        kept.push(file);
      }
    });
  } catch (error) {
    console.error(`Error: ${error.message}`);
  }

  return { removed, kept };
}

console.log('🧹 Post-build optimization: Removing PNGs that have a WebP equivalent...\n');

const { removed, kept } = removePngsWithWebpEquivalent(distPath);

if (removed.length > 0) {
  const sizeSaved = removed.length * 400;
  console.log(`✅ Removed ${removed.length} PNG files (WebP equivalent exists)`);
  console.log(`   Estimated size saved: ~${(sizeSaved / 1024).toFixed(1)}MB`);
} else {
  console.log('ℹ️  No PNG files with WebP equivalents found');
}

if (kept.length > 0) {
  console.log(`ℹ️  Kept ${kept.length} PNG files (no WebP equivalent — preserving)`);
}

console.log('\n📊 Build optimization complete!');
