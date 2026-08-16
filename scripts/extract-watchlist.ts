import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const token = process.env.TMDB_API_READ_ACCESS_TOKEN;

if (!token) {
  console.error('ERROR: TMDB_API_READ_ACCESS_TOKEN is not defined in .env');
  process.exit(1);
}

const tmdbHeaders = {
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json;charset=utf-8',
};

function decodeHtml(html: string): string {
  return html
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&rdquo;/g, '”')
    .replace(/&ldquo;/g, '“')
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

interface RawWatchlistItem {
  index: number;
  letterboxdPath: string;
  letterboxdUrl: string;
  rawName: string;
  title: string;
  year: number | null;
  page: number;
}

export interface WatchlistMovie {
  id: string;
  title: string;
  year: number | null;
  letterboxdPath: string;
  letterboxdUrl: string;
  tmdbId: number | null;
  posterPath: string | null;
  matchStatus: 'matched' | 'unmatched';
}

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '')
    .trim();
}

async function fetchLetterboxdPage(page: number): Promise<RawWatchlistItem[]> {
  const url = page === 1
    ? 'https://letterboxd.com/bvse/watchlist/'
    : `https://letterboxd.com/bvse/watchlist/page/${page}/`;

  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch page ${page}: HTTP ${res.status}`);
  }

  const text = await res.text();
  const regex = /data-item-link="(\/film\/[^\"]+\/)"[^>]*data-item-full-display-name="([^\"]+)"/g;
  let m: RegExpExecArray | null;
  const items: RawWatchlistItem[] = [];

  while ((m = regex.exec(text)) !== null) {
    const letterboxdPath = m[1];
    const rawName = decodeHtml(m[2].trim());
    const yearMatch = rawName.match(/^(.*?)\s*\((\d{4})\)$/);
    let title = rawName;
    let year: number | null = null;
    if (yearMatch) {
      title = yearMatch[1].trim();
      year = parseInt(yearMatch[2], 10);
    }

    items.push({
      index: items.length + 1,
      letterboxdPath,
      letterboxdUrl: `https://letterboxd.com${letterboxdPath}`,
      rawName,
      title,
      year,
      page,
    });
  }

  return items;
}

async function getTMDBInfoFromLetterboxdFilmPage(letterboxdPath: string): Promise<{ tmdbId: number | null; type: string | null }> {
  try {
    const res = await fetch(`https://letterboxd.com${letterboxdPath}`, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    });
    if (!res.ok) return { tmdbId: null, type: null };
    const html = await res.text();
    const idMatch = html.match(/data-tmdb-id="(\d+)"/i) || html.match(/themoviedb\.org\/movie\/(\d+)/i);
    const typeMatch = html.match(/data-tmdb-type="([^\"]+)"/i);
    return {
      tmdbId: idMatch ? parseInt(idMatch[1], 10) : null,
      type: typeMatch ? typeMatch[1] : null,
    };
  } catch (err) {
    return { tmdbId: null, type: null };
  }
}

interface TMDBSearchResult {
  id: number;
  title: string;
  original_title: string;
  release_date?: string;
  poster_path?: string | null;
}

async function searchTMDB(title: string, year: number | null): Promise<TMDBSearchResult[]> {
  try {
    let url = `${TMDB_BASE_URL}/search/movie?query=${encodeURIComponent(title)}&language=en-US`;
    if (year) {
      url += `&year=${year}`;
    }
    const res = await fetch(url, { headers: tmdbHeaders });
    if (!res.ok) return [];
    const data = await res.json();
    return data.results || [];
  } catch (err) {
    return [];
  }
}

async function getTMDBMovieDetails(tmdbId: number): Promise<{ id: number; title: string; release_date?: string; poster_path?: string | null } | null> {
  try {
    const res = await fetch(`${TMDB_BASE_URL}/movie/${tmdbId}?language=en-US`, { headers: tmdbHeaders });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    return null;
  }
}

async function run() {
  console.log('=== Step 1: Scrape all pages of the Letterboxd Watchlist ===');
  const allRawItems: RawWatchlistItem[] = [];
  let page = 1;
  let hasNext = true;

  while (hasNext) {
    process.stdout.write(`Fetching page ${page}... `);
    const items = await fetchLetterboxdPage(page);
    if (items.length === 0) {
      console.log('No items on page, finished.');
      hasNext = false;
      break;
    }
    console.log(`Extracted ${items.length} films.`);
    allRawItems.push(...items);

    if (items.length < 28) {
      hasNext = false;
      break;
    }
    page++;
    await new Promise((r) => setTimeout(r, 60));
  }

  console.log(`\nTotal Letterboxd films scraped: ${allRawItems.length} across ${page} pages.`);

  console.log('\n=== Step 2: Match each film to TMDB & resolve poster_path ===');
  const processedMovies: WatchlistMovie[] = [];

  const BATCH_SIZE = 15;
  for (let i = 0; i < allRawItems.length; i += BATCH_SIZE) {
    const batch = allRawItems.slice(i, i + BATCH_SIZE);

    const batchPromises = batch.map(async (raw, idxInBatch) => {
      const overallIndex = i + idxInBatch + 1;
      const formattedId = `watch-${String(overallIndex).padStart(3, '0')}`;

      let tmdbId: number | null = null;
      let posterPath: string | null = null;
      let matchStatus: 'matched' | 'unmatched' = 'unmatched';

      const normScrapedTitle = normalize(raw.title);

      // Strategy A: TMDB search with title + year
      const searchResults = await searchTMDB(raw.title, raw.year);
      if (searchResults.length > 0) {
        const exactMatch = searchResults.find((r) => {
          const normTmdb = normalize(r.title);
          const normOrig = normalize(r.original_title);
          const titleMatches = normTmdb === normScrapedTitle || normOrig === normScrapedTitle;
          if (!titleMatches) return false;
          if (raw.year && r.release_date) {
            const tmdbYear = parseInt(r.release_date.slice(0, 4), 10);
            return Math.abs(tmdbYear - raw.year) <= 1;
          }
          return true;
        });

        if (exactMatch) {
          tmdbId = exactMatch.id;
          posterPath = exactMatch.poster_path || null;
          matchStatus = 'matched';
        }
      }

      // Strategy B: TMDB search without year filter if no match yet
      if (!tmdbId && raw.year) {
        const fallbackResults = await searchTMDB(raw.title, null);
        const fallbackMatch = fallbackResults.find((r) => {
          const normTmdb = normalize(r.title);
          const normOrig = normalize(r.original_title);
          const titleMatches = normTmdb === normScrapedTitle || normOrig === normScrapedTitle;
          if (!titleMatches) return false;
          if (r.release_date) {
            const tmdbYear = parseInt(r.release_date.slice(0, 4), 10);
            return Math.abs(tmdbYear - raw.year) <= 1;
          }
          return false;
        });

        if (fallbackMatch) {
          tmdbId = fallbackMatch.id;
          posterPath = fallbackMatch.poster_path || null;
          matchStatus = 'matched';
        }
      }

      // Strategy C: Check Letterboxd slug (e.g. 'the-fabulous-baron-munchausen' -> 'the fabulous baron munchausen')
      if (!tmdbId) {
        const slugTitle = raw.letterboxdPath.replace(/^\/film\//, '').replace(/\/$/, '').replace(/-[0-9]{4}(?:-[0-9]+)?$/, '').replace(/-/g, ' ');
        if (slugTitle && slugTitle !== raw.title.toLowerCase()) {
          const slugResults = await searchTMDB(slugTitle, raw.year);
          const slugMatch = slugResults.find((r) => {
            if (raw.year && r.release_date) {
              const tmdbYear = parseInt(r.release_date.slice(0, 4), 10);
              return Math.abs(tmdbYear - raw.year) <= 1;
            }
            return true;
          });
          if (slugMatch) {
            tmdbId = slugMatch.id;
            posterPath = slugMatch.poster_path || null;
            matchStatus = 'matched';
          }
        }
      }

      // Strategy D: Letterboxd page fetch for exact data-tmdb-id
      if (!tmdbId) {
        // Small rate limit protection for letterboxd page fetches
        await new Promise((r) => setTimeout(r, 50));
        const lbInfo = await getTMDBInfoFromLetterboxdFilmPage(raw.letterboxdPath);
        if (lbInfo.tmdbId) {
          const details = await getTMDBMovieDetails(lbInfo.tmdbId);
          if (details) {
            tmdbId = details.id;
            posterPath = details.poster_path || null;
            matchStatus = 'matched';
          }
        }
      }

      // Ensure posterPath is populated if tmdbId is resolved
      if (tmdbId && !posterPath) {
        const details = await getTMDBMovieDetails(tmdbId);
        if (details && details.poster_path) {
          posterPath = details.poster_path;
        }
      }

      return {
        id: formattedId,
        title: raw.title,
        year: raw.year,
        letterboxdPath: raw.letterboxdPath,
        letterboxdUrl: raw.letterboxdUrl,
        tmdbId,
        posterPath,
        matchStatus,
      } as WatchlistMovie;
    });

    const resolvedBatch = await Promise.all(batchPromises);
    processedMovies.push(...resolvedBatch);

    const matchedSoFar = processedMovies.filter((m) => m.matchStatus === 'matched').length;
    const unmatchedSoFar = processedMovies.filter((m) => m.matchStatus === 'unmatched').length;

    if (processedMovies.length % 100 === 0 || processedMovies.length === allRawItems.length) {
      console.log(`Processed ${processedMovies.length} / ${allRawItems.length} (${matchedSoFar} matched, ${unmatchedSoFar} unmatched)`);
    }

    await new Promise((r) => setTimeout(r, 100));
  }

  console.log('\n=== Step 3: Write src/data/watchlist.ts ===');
  const fileContent = `import { WatchlistMovie } from '../types/movie';

export type { WatchlistMovie };

/**
 * Public Letterboxd Watchlist for user bvse (https://letterboxd.com/bvse/watchlist/)
 * Total entries: \${processedMovies.length}
 */
export const watchlistMovies: WatchlistMovie[] = \${JSON.stringify(processedMovies, null, 2)};
`;

  const outputPath = path.resolve(__dirname, '../src/data/watchlist.ts');
  fs.writeFileSync(outputPath, fileContent, 'utf-8');
  console.log(`Successfully saved ${processedMovies.length} watchlist movies to ${outputPath}`);
}

run().catch((err) => {
  console.error('Extraction failed:', err);
  process.exit(1);
});
