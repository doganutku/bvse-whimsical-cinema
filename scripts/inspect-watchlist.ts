import { watchlistMovies } from '../src/data/watchlist.js';
import { movies } from '../src/data/movies.js';

console.log('Total movies in watchlist:', watchlistMovies.length);

const unmatched = watchlistMovies.filter((m) => m.matchStatus === 'unmatched');
console.log('\nUnmatched count:', unmatched.length);
console.log(JSON.stringify(unmatched, null, 2));

const tmdbCounts = new Map<number, typeof watchlistMovies>();
watchlistMovies.forEach((m) => {
  if (m.tmdbId) {
    const list = tmdbCounts.get(m.tmdbId) || [];
    list.push(m);
    tmdbCounts.set(m.tmdbId, list);
  }
});

console.log('\nDuplicate TMDB IDs:');
let dupCount = 0;
for (const [tmdbId, items] of tmdbCounts.entries()) {
  if (items.length > 1) {
    dupCount++;
    console.log(`TMDB ID ${tmdbId} (appears ${items.length} times):`);
    items.forEach((item) => console.log(`  - [${item.id}] ${item.title} (${item.year}) -> ${item.letterboxdPath}`));
  }
}
console.log(`Total duplicate TMDB IDs: ${dupCount}`);

const noPosters = watchlistMovies.filter((m) => m.posterPath === null);
console.log('\nWithout Poster Path count:', noPosters.length);
noPosters.forEach((item) => console.log(`  - [${item.id}] ${item.title} (${item.year}) [TMDB: ${item.tmdbId}] [${item.matchStatus}] -> ${item.letterboxdPath}`));

console.log('\nFavorites Overlap:');
let overlapCount = 0;
movies.forEach((fav) => {
  const match = watchlistMovies.find((w) => w.tmdbId === fav.tmdbId);
  if (match) {
    overlapCount++;
    console.log(`  - Favorite #${fav.id} "${fav.title}" (${fav.year}, TMDB ${fav.tmdbId}) is Watchlist [${match.id}] "${match.title}"`);
  }
});
console.log(`Total Favorites in Watchlist: ${overlapCount} / 20`);
