import React, { useState, useEffect } from 'react';
import { movies } from './data/movies';
import { watchlistMovies } from './data/watchlist';
import { Movie, WatchlistMovie } from './types/movie';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { WatchlistPage } from './pages/WatchlistPage';
import { PosterInspectionPage } from './pages/PosterInspectionPage';
import { MovieDetailModal } from './components/MovieDetailModal';
import { Film, Wrench } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'collection' | 'watchlist' | 'dev-posters'>('home');
  const [selectedMovie, setSelectedMovie] = useState<Movie | WatchlistMovie | null>(null);

  // Sync navigation with URL hash for browser history and deep linking
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'dev-posters' || hash === 'dev/posters') {
        setSelectedMovie(null);
        setCurrentPage('dev-posters');
      } else if (hash.startsWith('watch-')) {
        const found = watchlistMovies.find((m) => m.id === hash);
        if (found) {
          setSelectedMovie(found);
          setCurrentPage('watchlist');
        } else {
          // Invalid watchlist ID: clear modal and stay on watchlist
          setSelectedMovie(null);
          setCurrentPage('watchlist');
        }
      } else if (hash.startsWith('movie-')) {
        const movieId = hash.replace('movie-', '');
        const found = movies.find((m) => m.id === movieId);
        if (found) {
          setSelectedMovie(found);
        } else {
          // Invalid movie ID: clear modal
          setSelectedMovie(null);
        }
      } else if (hash === 'watchlist') {
        setSelectedMovie(null);
        setCurrentPage('watchlist');
      } else if (hash === 'collection' || hash === 'favorites') {
        setSelectedMovie(null);
        setCurrentPage('collection');
      } else if (hash === 'home' || hash === '') {
        setSelectedMovie(null);
        setCurrentPage('home');
      } else {
        // Unknown route: gracefully clear modal
        setSelectedMovie(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: 'home' | 'collection' | 'watchlist' | 'dev-posters') => {
    setSelectedMovie(null);
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectFavoriteMovie = (movie: Movie) => {
    setSelectedMovie(movie);
    window.location.hash = `movie-${movie.id}`;
  };

  const handleSelectWatchlistMovie = (movie: WatchlistMovie) => {
    setSelectedMovie(movie);
    window.location.hash = movie.id;
  };

  const handleCloseMovieDetail = () => {
    setSelectedMovie(null);
    window.location.hash = currentPage === 'dev-posters' ? 'home' : currentPage;
  };

  // If in Dev Poster Research utility mode
  if (currentPage === 'dev-posters') {
    return <PosterInspectionPage onBackToApp={() => navigateTo('home')} />;
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        totalMoviesCount={movies.length}
        totalWatchlistCount={watchlistMovies.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 pt-5 sm:pt-8">
        {currentPage === 'home' && (
          <HomePage
            movies={movies}
            watchlistMovies={watchlistMovies}
            onNavigateToCollection={() => navigateTo('collection')}
            onNavigateToWatchlist={() => navigateTo('watchlist')}
            onSelectMovie={handleSelectFavoriteMovie}
            onSelectWatchlistMovie={handleSelectWatchlistMovie}
          />
        )}
        {currentPage === 'collection' && (
          <CollectionPage
            movies={movies}
            onSelectMovie={handleSelectFavoriteMovie}
          />
        )}
        {currentPage === 'watchlist' && (
          <WatchlistPage
            movies={watchlistMovies}
            onSelectMovie={handleSelectWatchlistMovie}
          />
        )}
      </main>

      {/* Detail Modal */}
      <MovieDetailModal
        movie={selectedMovie}
        onClose={handleCloseMovieDetail}
      />

      {/* Simple Clean Footer */}
      <footer className="mt-auto border-t border-neutral-900 bg-neutral-950 py-5 sm:py-6 text-xs text-neutral-500">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <Film className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span>Bvse's Whimsical Cinema</span>
            <span>•</span>
            <span>Personal Archive</span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:gap-4">
            <p className="text-neutral-400">
              {movies.length} favorites & {watchlistMovies.length.toLocaleString()} watchlist films
            </p>

            {/* Discreet Dev Tool Entrypoint */}
            <a
              href="#dev-posters"
              className="inline-flex items-center gap-1 text-neutral-500 hover:text-amber-400/80 transition-colors text-[11px]"
              title="Open TMDB Poster Research Utility"
            >
              <Wrench className="w-3 h-3" />
              <span>Dev Utility</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

