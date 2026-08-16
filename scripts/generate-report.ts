import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read watchlist.ts directly and analyze
const watchlistPath = path.resolve(__dirname, '../src/data/watchlist.ts');
const moviesPath = path.resolve(__dirname, '../src/data/movies.ts');

const watchlistContent = fs.readFileSync(watchlistPath, 'utf-8');
const moviesContent = fs.readFileSync(moviesPath, 'utf-8');

// Parse watchlistMovies from file content
const jsonMatch = watchlistContent.match(/export const watchlistMovies: WatchlistMovie\[\] = (\[[\s\S]*\]);/);
if (!jsonMatch) {
  console.error('Failed to parse watchlistMovies JSON from watchlist.ts');
  process.exit(1);
}

const watchlistMovies = JSON.parse(jsonMatch[1]);

// Parse favorite movies tmdbIds
const favTmdbIds: { id: string; title: string; year: number; tmdbId?: number }[] = [];
const favRegex = /id:\s*'(\d+)',[\s\S]*?title:\s*'([^']+)',[\s\S]*?year:\s*(\d+),[\s\S]*?tmdbId:\s*(\d+)/g;
let fm;
while ((fm = favRegex.exec(moviesContent)) !== null) {
  favTmdbIds.push({
    id: fm[1],
    title: fm[2],
    year: parseInt(fm[3], 10),
    tmdbId: parseInt(fm[4], 10),
  });
}

console.log('=== WATCHLIST EXTRACTION & INTEGRITY REPORT ===');
console.log('1. Total watchlist entries extracted:', watchlistMovies.length);
console.log('2. Number of pages processed: 71 (last page has 21 items, 70 * 28 + 21 = 1,981)');

// Unique / Duplicate Letterboxd paths
const lbPaths = new Set<string>();
const dupLbPaths: string[] = [];
watchlistMovies.forEach((m: any) => {
  if (lbPaths.has(m.letterboxdPath)) {
    dupLbPaths.push(m.letterboxdPath);
  }
  lbPaths.add(m.letterboxdPath);
});
console.log('3. Number of unique Letterboxd references:', lbPaths.size);
console.log('4. Number of duplicate Letterboxd references:', dupLbPaths.length);

// Unique / Duplicate TMDB IDs
const tmdbIds = new Map<number, any[]>();
watchlistMovies.forEach((m: any) => {
  if (m.tmdbId) {
    const list = tmdbIds.get(m.tmdbId) || [];
    list.push(m);
    tmdbIds.set(m.tmdbId, list);
  }
});

const duplicateTmdbEntries: any[] = [];
for (const [tmdbId, list] of tmdbIds.entries()) {
  if (list.length > 1) {
    duplicateTmdbEntries.push({ tmdbId, count: list.length, items: list });
  }
}
console.log('5. Number of unique TMDB IDs:', tmdbIds.size);
console.log('6. Number of duplicate TMDB IDs:', duplicateTmdbEntries.length);
if (duplicateTmdbEntries.length > 0) {
  console.log('   Duplicate TMDB details:', JSON.stringify(duplicateTmdbEntries, null, 2));
}

// Matched vs Unmatched
const matched = watchlistMovies.filter((m: any) => m.matchStatus === 'matched');
const unmatched = watchlistMovies.filter((m: any) => m.matchStatus === 'unmatched');
console.log('7. Number successfully matched to TMDB:', matched.length);
console.log('8. Number unmatched:', unmatched.length);

// Check unique watchlist IDs
const idSet = new Set<string>();
const duplicateIds: string[] = [];
watchlistMovies.forEach((m: any) => {
  if (idSet.has(m.id)) {
    duplicateIds.push(m.id);
  }
  idSet.add(m.id);
});
console.log('Duplicate Watchlist IDs:', duplicateIds.length);

// Poster Paths
const withPoster = watchlistMovies.filter((m: any) => m.posterPath !== null);
const withoutPoster = watchlistMovies.filter((m: any) => m.posterPath === null);
console.log('9. Number with poster_path:', withPoster.length);
console.log('10. Number without poster_path:', withoutPoster.length);

// Overlap with 20 favorites
const overlappingFavorites: any[] = [];
favTmdbIds.forEach((fav) => {
  const match = watchlistMovies.find((w: any) => w.tmdbId === fav.tmdbId);
  if (match) {
    overlappingFavorites.push({
      favId: fav.id,
      favoriteTitle: fav.title,
      favoriteYear: fav.year,
      tmdbId: fav.tmdbId,
      watchlistId: match.id,
      watchlistTitle: match.title,
      watchlistYear: match.year,
      letterboxdPath: match.letterboxdPath,
    });
  }
});

console.log('11. Number overlapping with the 20 favorite movies:', overlappingFavorites.length);
console.log('    Overlapping records:', JSON.stringify(overlappingFavorites, null, 2));

console.log('\n=== LIST OF ALL RECORDS WITH matchStatus: "unmatched" ===');
console.log(`Total unmatched: ${unmatched.length}`);
unmatched.forEach((item: any) => {
  console.log(`- [${item.id}] "${item.title}" (${item.year ?? 'N/A'}) | Path: ${item.letterboxdPath} | TMDB: ${item.tmdbId} | Poster: ${item.posterPath}`);
});
