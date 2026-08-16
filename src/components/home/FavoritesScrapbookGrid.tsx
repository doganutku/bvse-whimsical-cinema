import React from 'react';
import { Movie } from '../../types/movie';
import { MoviePoster } from '../MoviePoster';
import {
  SparkleDoodle,
  RibbonBowSticker,
  CherriesSticker,
  DaisyFlowerSticker,
  VintageWashiTape,
} from '../WhimsicalDoodles';
import { Heart, ArrowRight, Star } from 'lucide-react';

interface FavoritesScrapbookGridProps {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
  onNavigateToCollection: () => void;
}

export const FavoritesScrapbookGrid: React.FC<FavoritesScrapbookGridProps> = ({
  movies,
  onSelectMovie,
  onNavigateToCollection,
}) => {
  // Select a rich sample of 6 diverse favorites for the scrapbook shelf
  // (e.g., Céline and Julie, House, Daisies, Suspiria, Four Adventures, Dreams)
  const previewIds = ['2', '6', '18', '8', '10', '13'];
  const previewFavorites = previewIds
    .map((id) => movies.find((m) => m.id === id))
    .filter((m): m is Movie => m !== undefined);

  // Fallback if specific IDs aren't found
  const displayList =
    previewFavorites.length >= 4 ? previewFavorites : movies.slice(1, 7);

  // Alternating tilts and washi tape colors for lovely handmade scrapbooking rhythm
  const tiltClasses = [
    'rotate-[-1.5deg]',
    'rotate-[1.2deg]',
    'rotate-[-1deg]',
    'rotate-[1.5deg]',
    'rotate-[-1.2deg]',
    'rotate-[1deg]',
  ];

  const tapeColors = ['#F2D88F', '#E36888', '#B4B534', '#6698CC', '#F08C21', '#F2D88F'];

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#2C2722] pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#2E1A22] text-[#E36888] text-xs font-medium border border-[#E36888]/40">
              <Heart className="w-3 h-3 fill-[#E36888]" />
              <span className="font-handwriting text-sm font-bold">Curated Vault</span>
            </span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl text-[#FAF6EE] tracking-tight">
            Films She Keeps Close
          </h2>
          <p className="text-sm text-[#A89F8F] font-serif-vintage italic mt-1">
            20 films chosen for reasons that don't always fit in a database.
          </p>
        </div>

        <button
          id="view-all-favorites-top-btn"
          onClick={onNavigateToCollection}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#F08C21] hover:text-[#ff9c38] transition-colors group cursor-pointer self-start sm:self-auto"
        >
          <span>Open all {movies.length} Favorites</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Scrapbook Polaroid Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-5">
        {displayList.map((movie, index) => {
          const tilt = tiltClasses[index % tiltClasses.length];
          const tapeColor = tapeColors[index % tapeColors.length];

          return (
            <div
              key={movie.id}
              onClick={() => onSelectMovie(movie)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectMovie(movie);
                }
              }}
              className={`group relative bg-[#FAF6EE] p-2 sm:p-2.5 pb-3.5 sm:pb-4 rounded-xl shadow-lg border border-[#E8DFC8] ${tilt} hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300 cursor-pointer flex flex-col justify-between`}
            >
              {/* Tape on top */}
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
                <VintageWashiTape color={tapeColor} className="w-10 sm:w-12 h-2.5 sm:h-3" />
              </div>

              {/* Poster Image */}
              <div className="aspect-[2/3] w-full rounded-lg overflow-hidden bg-[#141210] border border-[#201D1A]/20 relative shadow-inner">
                <MoviePoster
                  posterUrl={movie.posterUrl}
                  movieTitle={movie.title}
                  movieId={movie.id}
                  year={movie.year}
                  imgClassName="group-hover:scale-108 transition-transform duration-300"
                />

                <div className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-[#161412]/85 backdrop-blur-xs text-[#F2D88F] text-[10px] font-mono font-bold flex items-center gap-0.5">
                  <Star className="w-2.5 h-2.5 fill-[#F2D88F]" />
                  <span>{movie.imdbRating?.toFixed(1) || '7.2'}</span>
                </div>
              </div>

              {/* Handwritten Card Caption */}
              <div className="mt-2 text-center">
                <h3 className="font-handwriting text-sm sm:text-base font-bold text-[#201D1A] line-clamp-1 leading-tight group-hover:text-[#E36888] transition-colors">
                  {movie.title}
                </h3>
                <p className="text-[10px] sm:text-[11px] font-mono text-[#7A6F5D] mt-0.5">
                  {movie.year} · #{movie.id}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Exploration Banner */}
      <div className="bg-[#1A1714] border border-[#2D2822] rounded-2xl p-3.5 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 text-left">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#28231E] border border-[#E36888]/40 flex items-center justify-center text-[#E36888] shrink-0">
            <RibbonBowSticker size={22} color="#E36888" />
          </div>
          <div>
            <h4 className="font-display text-sm sm:text-base text-[#FAF6EE]">
              Complete 20-Film Curated Gallery
            </h4>
            <p className="text-xs text-[#A89F8F] font-serif-vintage italic">
              Featuring full synopses, cast directories, director credits, and personal curator notes.
            </p>
          </div>
        </div>

        <button
          onClick={onNavigateToCollection}
          className="px-4 sm:px-5 py-2.5 rounded-xl bg-[#241F1A] hover:bg-[#2E2822] text-[#FAF6EE] hover:text-[#F08C21] text-xs sm:text-sm font-semibold border border-[#3D362D] hover:border-[#F08C21]/50 transition-all shrink-0 cursor-pointer flex items-center justify-center gap-2 min-h-[44px]"
        >
          <span>View All 20 Favorites Gallery</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
};
