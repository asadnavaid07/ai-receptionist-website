#!/usr/bin/env node
/**
 * Post-build optimization script
 * Removes PNG files from dist folder since WebP equivalents exist
 * Saves ~70MB in production bundle
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.join(__dirname, '../dist');

function removeFiles(directory, pattern) {
  try {
    const files = fs.readdirSync(directory, { recursive: true });
    const removed = [];
    
    files.forEach(file => {
      const filePath = path.join(directory, file);
      if (pattern.test(file) && fs.statSync(filePath).isFile()) {
        fs.unlinkSync(filePath);
        removed.push(file);
      }
    });

    return removed;
  } catch (error) {
    console.error(`Error removing files: ${error.message}`);
    return [];
  }
}

console.log('🧹 Post-build optimization: Removing PNG files from dist...\n');

// Remove all .png files from dist (WebP equivalents exist)
const removedPng = removeFiles(distPath, /\.png$/i);

if (removedPng.length > 0) {
  const sizeSaved = removedPng.length * 400; // rough estimate ~400KB per PNG on average
  console.log(`✅ Removed ${removedPng.length} PNG files`);
  console.log(`   Estimated size saved: ~${(sizeSaved / 1024).toFixed(1)}MB\n`);
} else {
  console.log('ℹ️  No PNG files found to remove\n');
}

console.log('📊 Build optimization complete!');
