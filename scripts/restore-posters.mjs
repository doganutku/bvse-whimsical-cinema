#!/usr/bin/env node

/**
 * Restore the 20 curated Favorite Movie posters from the verified
 * originalUrl values in src/data/posterSelections.ts.
 *
 * The script intentionally:
 * - does not use the TMDB API or an API token;
 * - downloads the exact verified poster URLs already recorded in the repo;
 * - writes to a temporary file first and only replaces the target after
 *   all binary/JPEG/dimension checks pass;
 * - rejects UTF-8 replacement-character corruption (EF BF BD);
 * - verifies the JPEG SOI marker and image dimensions.
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ROOT = process.cwd();
const SELECTIONS_FILE = path.join(ROOT, 'src', 'data', 'posterSelections.ts');
const POSTERS_DIR = path.join(ROOT, 'public', 'posters');

function fail(message) {
  throw new Error(message);
}

function parsePosterSelections(source) {
  const blocks = source.match(/\{\s*movieId:[\s\S]*?\n\s*\},/g) ?? [];
  const items = [];

  for (const block of blocks) {
    const movieId = block.match(/movieId:\s*'([^']+)'/)?.[1];
    const localPath = block.match(/localPath:\s*'([^']+)'/)?.[1];
    const originalUrl = block.match(/originalUrl:\s*'([^']+)'/)?.[1];
    const width = Number(block.match(/width:\s*(\d+)/)?.[1]);
    const height = Number(block.match(/height:\s*(\d+)/)?.[1]);

    if (!movieId || !localPath || !originalUrl || !Number.isFinite(width) || !Number.isFinite(height)) {
      continue;
    }

    items.push({ movieId, localPath, originalUrl, width, height });
  }

  return items.sort((a, b) => Number(a.movieId) - Number(b.movieId));
}

function containsReplacementCharacters(buffer) {
  for (let i = 0; i <= buffer.length - 3; i += 1) {
    if (buffer[i] === 0xef && buffer[i + 1] === 0xbf && buffer[i + 2] === 0xbd) {
      return true;
    }
  }
  return false;
}

function getJpegDimensions(buffer) {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8 || buffer[2] !== 0xff) {
    return null;
  }

  let offset = 2;
  while (offset < buffer.length - 8) {
    // Seek to a marker prefix.
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }

    // Skip fill bytes (FF FF ...).
    while (buffer[offset] === 0xff) offset += 1;
    if (offset >= buffer.length) return null;

    const marker = buffer[offset];
    offset += 1;

    // Standalone markers without a length field.
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
      continue;
    }

    if (offset + 2 > buffer.length) return null;
    const segmentLength = buffer.readUInt16BE(offset);
    if (segmentLength < 2 || offset + segmentLength > buffer.length) return null;

    // Baseline, extended sequential, progressive and lossless SOF markers.
    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);

    if (isSof) {
      if (offset + 7 > buffer.length) return null;
      const height = buffer.readUInt16BE(offset + 3);
      const width = buffer.readUInt16BE(offset + 5);
      return { width, height };
    }

    offset += segmentLength;
  }

  return null;
}

function validateJpeg(buffer, expectedWidth, expectedHeight) {
  if (buffer.length === 0) fail('empty file');
  if (buffer[0] !== 0xff || buffer[1] !== 0xd8 || buffer[2] !== 0xff) {
    fail('invalid JPEG SOI/header');
  }
  if (containsReplacementCharacters(buffer)) {
    fail('contains UTF-8 replacement bytes EF BF BD');
  }

  const dimensions = getJpegDimensions(buffer);
  if (!dimensions) fail('could not read JPEG dimensions');
  if (dimensions.width !== expectedWidth || dimensions.height !== expectedHeight) {
    fail(`dimension mismatch: got ${dimensions.width}x${dimensions.height}, expected ${expectedWidth}x${expectedHeight}`);
  }

  return dimensions;
}

async function main() {
  if (!fs.existsSync(SELECTIONS_FILE)) fail(`missing ${SELECTIONS_FILE}`);

  const source = fs.readFileSync(SELECTIONS_FILE, 'utf8');
  const items = parsePosterSelections(source);

  if (items.length !== 20) {
    fail(`expected 20 poster selections, found ${items.length}`);
  }

  fs.mkdirSync(POSTERS_DIR, { recursive: true });

  console.log(`Restoring ${items.length} verified Favorite Movie posters...\n`);

  const results = [];

  for (const item of items) {
    const filename = path.basename(item.localPath);
    const targetPath = path.join(POSTERS_DIR, filename);
    const tempPath = `${targetPath}.download.tmp`;

    process.stdout.write(`#${item.movieId.padStart(2, '0')} ${filename} ... `);

    try {
      const response = await fetch(item.originalUrl, {
        headers: { 'User-Agent': 'Bvse-Whimsical-Cinema-Poster-Restorer/1.0' },
      });

      if (!response.ok) {
        fail(`HTTP ${response.status} ${response.statusText}`);
      }

      const contentType = response.headers.get('content-type') || '';
      const buffer = Buffer.from(await response.arrayBuffer());

      // Validate the downloaded binary before replacing anything.
      const dimensions = validateJpeg(buffer, item.width, item.height);

      fs.writeFileSync(tempPath, buffer);
      fs.renameSync(tempPath, targetPath);

      const kb = (buffer.length / 1024).toFixed(1);
      console.log(`OK — ${dimensions.width}x${dimensions.height} — ${kb} KB`);
      results.push({ id: item.movieId, status: 'OK' });

      if (contentType && !contentType.toLowerCase().includes('image/jpeg')) {
        console.warn(`   Warning: server Content-Type was ${contentType}, but binary JPEG validation passed.`);
      }
    } catch (error) {
      if (fs.existsSync(tempPath)) fs.rmSync(tempPath, { force: true });
      const message = error instanceof Error ? error.message : String(error);
      console.log(`FAILED — ${message}`);
      results.push({ id: item.movieId, status: 'FAILED', message });
    }

    // Keep requests polite and avoid hammering the image host.
    await new Promise((resolve) => setTimeout(resolve, 150));
  }

  const failed = results.filter((result) => result.status !== 'OK');
  console.log('\n----------------------------------------');
  console.log(`Poster restoration: ${results.length - failed.length}/${results.length} passed`);

  if (failed.length > 0) {
    console.error('\nFailed posters:');
    for (const result of failed) {
      console.error(`- #${result.id}: ${result.message}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log('All 20 posters were restored and binary-verified successfully.');
  console.log('No source data or application code was modified by this script.');
}

main().catch((error) => {
  console.error(`\nERROR: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
