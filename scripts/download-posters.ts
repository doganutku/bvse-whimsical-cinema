import fs from 'fs';
import path from 'path';

interface VerifiedPosterItem {
  movieId: string;
  title: string;
  tmdbId: number;
  url: string;
  expectedWidth: number;
  expectedHeight: number;
  expectedLanguage: string | null;
}

export const verifiedPosters: VerifiedPosterItem[] = [
  {
    movieId: '1',
    title: 'When the Cat Comes',
    tmdbId: 47852,
    url: 'https://image.tmdb.org/t/p/original/3DLqyha51OGqAtXzf1hkI0lDFox.jpg',
    expectedWidth: 1000,
    expectedHeight: 1500,
    expectedLanguage: 'en',
  },
  {
    movieId: '2',
    title: 'Céline and Julie Go Boating',
    tmdbId: 27019,
    url: 'https://image.tmdb.org/t/p/original/h62tGTMdVVUThFwl5b4EP18cBhb.jpg',
    expectedWidth: 1229,
    expectedHeight: 1844,
    expectedLanguage: 'en',
  },
  {
    movieId: '3',
    title: 'Killer Klowns from Outer Space',
    tmdbId: 16296,
    url: 'https://image.tmdb.org/t/p/original/nOC22f6kzrKPWXBoYr2XNWfMFEh.jpg',
    expectedWidth: 1000,
    expectedHeight: 1500,
    expectedLanguage: 'en',
  },
  {
    movieId: '4',
    title: 'The Hourglass Sanatorium',
    tmdbId: 45698,
    url: 'https://image.tmdb.org/t/p/original/gendBHi7n7HV3KwGXoAIc1kHjsW.jpg',
    expectedWidth: 2000,
    expectedHeight: 3000,
    expectedLanguage: 'en',
  },
  {
    movieId: '5',
    title: 'Possession',
    tmdbId: 21484,
    url: 'https://image.tmdb.org/t/p/original/yAVfhwRyFm7i0zuMe1lxvXwwwvU.jpg',
    expectedWidth: 1200,
    expectedHeight: 1800,
    expectedLanguage: 'fr',
  },
  {
    movieId: '6',
    title: 'House',
    tmdbId: 25623,
    url: 'https://image.tmdb.org/t/p/original/myMnHnG6kxYaQYknnW76VCHBpYT.jpg',
    expectedWidth: 2000,
    expectedHeight: 3000,
    expectedLanguage: 'en',
  },
  {
    movieId: '7',
    title: 'The Abominable Dr. Phibes',
    tmdbId: 17965,
    url: 'https://image.tmdb.org/t/p/original/pvwUNuxBAtUKvxW3oEt2tjbZs8N.jpg',
    expectedWidth: 1000,
    expectedHeight: 1500,
    expectedLanguage: 'en',
  },
  {
    movieId: '8',
    title: 'Suspiria',
    tmdbId: 11906,
    url: 'https://image.tmdb.org/t/p/original/sEcvc9h1X3hYZdFgtiiKMm6RB3f.jpg',
    expectedWidth: 1400,
    expectedHeight: 2100,
    expectedLanguage: 'en',
  },
  {
    movieId: '9',
    title: 'Mulholland Drive',
    tmdbId: 1018,
    url: 'https://image.tmdb.org/t/p/original/d6O9xIMiVL4J3wUbutwWQWSWbXO.jpg',
    expectedWidth: 2000,
    expectedHeight: 3000,
    expectedLanguage: 'en',
  },
  {
    movieId: '10',
    title: 'Four Adventures of Reinette and Mirabelle',
    tmdbId: 37189,
    url: 'https://image.tmdb.org/t/p/original/iXydrbtUGX7CUutomhtMtlUd3Cb.jpg',
    expectedWidth: 2000,
    expectedHeight: 3000,
    expectedLanguage: 'en',
  },
  {
    movieId: '11',
    title: 'Duelle',
    tmdbId: 65707,
    url: 'https://image.tmdb.org/t/p/original/fYaFwG0MWtPqUO93eyrd3sdgiHl.jpg',
    expectedWidth: 1000,
    expectedHeight: 1500,
    expectedLanguage: 'fr',
  },
  {
    movieId: '12',
    title: 'Cemetery Man',
    tmdbId: 21588,
    url: 'https://image.tmdb.org/t/p/original/cI5AV3jCuxmoQp0N7Z16SI2b7Xk.jpg',
    expectedWidth: 1952,
    expectedHeight: 2928,
    expectedLanguage: 'en',
  },
  {
    movieId: '13',
    title: 'Dreams',
    tmdbId: 12516,
    url: 'https://image.tmdb.org/t/p/original/ua17wrOrUjyqxuYmnUrmOVBMf4G.jpg',
    expectedWidth: 2000,
    expectedHeight: 3000,
    expectedLanguage: 'en',
  },
  {
    movieId: '14',
    title: 'Liquid Sky',
    tmdbId: 20980,
    url: 'https://image.tmdb.org/t/p/original/jbpP3bmiyDMmEussO9tDOrogsiI.jpg',
    expectedWidth: 1092,
    expectedHeight: 1639,
    expectedLanguage: 'en',
  },
  {
    movieId: '15',
    title: 'Tokyo!',
    tmdbId: 8938,
    url: 'https://image.tmdb.org/t/p/original/vJlx3Gx4kWOM8fqomjRB0KsWws4.jpg',
    expectedWidth: 680,
    expectedHeight: 1000,
    expectedLanguage: 'en',
  },
  {
    movieId: '16',
    title: 'Little Otik',
    tmdbId: 18939,
    url: 'https://image.tmdb.org/t/p/original/86uoXmcgXKZQa35V1AsKVXY3NvX.jpg',
    expectedWidth: 960,
    expectedHeight: 1440,
    expectedLanguage: 'en',
  },
  {
    movieId: '17',
    title: 'Hakuchi: The Innocent',
    tmdbId: 145766,
    url: 'https://image.tmdb.org/t/p/original/otZeJFuxpAKSGslXGnZSDSnKQQW.jpg',
    expectedWidth: 2000,
    expectedHeight: 3000,
    expectedLanguage: 'en',
  },
  {
    movieId: '18',
    title: 'Daisies',
    tmdbId: 46919,
    url: 'https://image.tmdb.org/t/p/original/7LYp1ADG89rWeeY81ctxe73VEqp.jpg',
    expectedWidth: 1000,
    expectedHeight: 1500,
    expectedLanguage: 'en',
  },
  {
    movieId: '19',
    title: 'Audition',
    tmdbId: 11075,
    url: 'https://image.tmdb.org/t/p/original/zwGaUMm0wAqi0wkO7LJDlwoA5LP.jpg',
    expectedWidth: 2000,
    expectedHeight: 3000,
    expectedLanguage: 'en',
  },
  {
    movieId: '20',
    title: 'Fascination',
    tmdbId: 29562,
    url: 'https://image.tmdb.org/t/p/original/whBLNyUgufpF1asv9GBKl1nYqPg.jpg',
    expectedWidth: 2000,
    expectedHeight: 3000,
    expectedLanguage: 'fr',
  },
];

/**
 * Parses JPEG buffer to extract width and height from SOF markers (SOF0, SOF1, SOF2).
 */
function getJpegDimensions(buffer: Buffer): { width: number; height: number } | null {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) {
    return null; // Not a JPEG
  }

  let offset = 2;
  while (offset < buffer.length - 8) {
    if (buffer[offset] !== 0xff) {
      offset++;
      continue;
    }

    const marker = buffer[offset + 1];
    // SOF markers: 0xC0 (baseline), 0xC1 (extended sequential), 0xC2 (progressive)
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      const height = buffer.readUInt16BE(offset + 5);
      const width = buffer.readUInt16BE(offset + 7);
      return { width, height };
    }

    // Skip to next marker
    const length = buffer.readUInt16BE(offset + 2);
    offset += 2 + length;
  }

  return null;
}

async function downloadPosters() {
  const postersDir = path.join(process.cwd(), 'public', 'posters');
  if (!fs.existsSync(postersDir)) {
    fs.mkdirSync(postersDir, { recursive: true });
  }

  console.log(`Starting download of 20 verified posters into ${postersDir}...`);

  const results = [];

  for (const item of verifiedPosters) {
    const filename = `${item.movieId}.jpg`;
    const targetPath = path.join(postersDir, filename);

    console.log(`Downloading #${item.movieId}: ${item.title} from ${item.url}...`);

    try {
      const response = await fetch(item.url);
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status} fetching ${item.url}`);
      }

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      if (buffer.length === 0) {
        throw new Error(`Received 0 bytes for #${item.movieId}`);
      }

      fs.writeFileSync(targetPath, buffer);

      const dimensions = getJpegDimensions(buffer);
      const fileSize = buffer.length;

      const widthMatch = dimensions ? dimensions.width === item.expectedWidth : false;
      const heightMatch = dimensions ? dimensions.height === item.expectedHeight : false;

      results.push({
        movieId: item.movieId,
        title: item.title,
        filename,
        fileSize,
        detectedDimensions: dimensions ? `${dimensions.width}x${dimensions.height}` : 'unknown',
        expectedDimensions: `${item.expectedWidth}x${item.expectedHeight}`,
        dimensionsMatch: widthMatch && heightMatch,
        status: widthMatch && heightMatch ? 'OK' : 'MISMATCH',
      });

      console.log(
        `✓ Saved ${filename} (${(fileSize / 1024).toFixed(1)} KB) - ${dimensions?.width}x${dimensions?.height}`
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`✗ Failed downloading #${item.movieId}: ${msg}`);
      results.push({
        movieId: item.movieId,
        title: item.title,
        filename,
        fileSize: 0,
        detectedDimensions: 'error',
        expectedDimensions: `${item.expectedWidth}x${item.expectedHeight}`,
        dimensionsMatch: false,
        status: `ERROR: ${msg}`,
      });
    }

    // Small delay between downloads
    await new Promise((r) => setTimeout(r, 120));
  }

  console.log('\n--- DOWNLOAD & VERIFICATION SUMMARY ---');
  console.table(results);

  const allPassed = results.every((r) => r.status === 'OK');
  if (allPassed) {
    console.log('\nSUCCESS: All 20 posters downloaded and dimension-verified successfully!');
  } else {
    console.error('\nWARNING: Some posters failed verification. Check table above.');
    process.exitCode = 1;
  }
}

downloadPosters();
