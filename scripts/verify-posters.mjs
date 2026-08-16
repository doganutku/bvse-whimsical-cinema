#!/usr/bin/env node

/** Verify public/posters/1.jpg through 20.jpg against posterSelections.ts. */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ROOT = process.cwd();
const selectionsFile = path.join(ROOT, 'src', 'data', 'posterSelections.ts');
const postersDir = path.join(ROOT, 'public', 'posters');

function parseSelections(source) {
  const blocks = source.match(/\{\s*movieId:[\s\S]*?\n\s*\},/g) ?? [];
  return blocks.map((block) => ({
    movieId: block.match(/movieId:\s*'([^']+)'/)?.[1],
    width: Number(block.match(/width:\s*(\d+)/)?.[1]),
    height: Number(block.match(/height:\s*(\d+)/)?.[1]),
  })).filter((x) => x.movieId).sort((a, b) => Number(a.movieId) - Number(b.movieId));
}

function replacementBytes(buffer) {
  for (let i = 0; i <= buffer.length - 3; i += 1) {
    if (buffer[i] === 0xef && buffer[i + 1] === 0xbf && buffer[i + 2] === 0xbd) return true;
  }
  return false;
}

function jpegDimensions(buffer) {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8 || buffer[2] !== 0xff) return null;
  let offset = 2;
  while (offset < buffer.length - 8) {
    if (buffer[offset] !== 0xff) { offset += 1; continue; }
    while (buffer[offset] === 0xff) offset += 1;
    const marker = buffer[offset++];
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > buffer.length) return null;
    const length = buffer.readUInt16BE(offset);
    if (length < 2 || offset + length > buffer.length) return null;
    const sof = (marker >= 0xc0 && marker <= 0xc3) || (marker >= 0xc5 && marker <= 0xc7) || (marker >= 0xc9 && marker <= 0xcb) || (marker >= 0xcd && marker <= 0xcf);
    if (sof) return { width: buffer.readUInt16BE(offset + 5), height: buffer.readUInt16BE(offset + 3) };
    offset += length;
  }
  return null;
}

if (!fs.existsSync(selectionsFile)) throw new Error('src/data/posterSelections.ts not found');
const selections = parseSelections(fs.readFileSync(selectionsFile, 'utf8'));
if (selections.length !== 20) throw new Error(`Expected 20 selections, found ${selections.length}`);

let passed = 0;
for (const item of selections) {
  const filename = `${item.movieId}.jpg`;
  const file = path.join(postersDir, filename);
  if (!fs.existsSync(file)) {
    console.log(`✗ ${filename} — missing`);
    continue;
  }
  const buffer = fs.readFileSync(file);
  const dimensions = jpegDimensions(buffer);
  const ok = buffer.length > 0 && !replacementBytes(buffer) && dimensions?.width === item.width && dimensions?.height === item.height;
  if (ok) {
    console.log(`✓ ${filename} — ${dimensions.width}x${dimensions.height}`);
    passed += 1;
  } else {
    console.log(`✗ ${filename} — invalid or dimension mismatch`);
  }
}

console.log(`\nVerification: ${passed}/20 passed.`);
if (passed !== 20) process.exitCode = 1;
