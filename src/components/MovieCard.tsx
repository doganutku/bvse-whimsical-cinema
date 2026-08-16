import React from 'react';
import { Movie } from '../types/movie';
import { Heart, Star } from 'lucide-react';
import { MoviePoster } from './MoviePoster';
import { SparkleDoodle, RibbonBowSticker } from './WhimsicalDoodles';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  const directorsList = movie.directors?.length > 0 ? movie.directors.join(', ') : null;
  const genresList = movie.genres?.length > 0 ? movie.genres : [];
  const hasImdbRating = typeof movie.imdbRating === 'number' && movie.imdbRating > 0;

  return (
    <article
      id={`movie-card-${movie.id}`}
      onClick={() => onClick(movie)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(movie);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${movie.title} (${movie.year})`}
      className="group relative flex flex-col bg-[#1A1714] border border-[#2D2822] hover:border-[#F2D88F]/50 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F08C21]/60"
    >
      {/* Poster Container */}
      <div className="relative w-full border-b border-[#2C2722] bg-[#141210]">
        <MoviePoster
          posterUrl={movie.posterUrl}
          movieTitle={movie.title}
          movieId={movie.id}
          year={movie.year}
          imgClassName="group-hover:scale-104 transition-transform duration-300 ease-out"
        />

        {/* Top Badges Overlay (Rating and Favorite) */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between pointer-events-none z-10">
          {hasImdbRating ? (
            <div className="px-2.5 py-0.5 rounded-full bg-[#161412]/85 backdrop-blur-xs border border-[#F2D88F]/40 inline-flex items-center gap-1 text-[#F2D88F] font-mono text-xs shadow-xs">
              <Star className="w-3 h-3 fill-[#F2D88F] text-[#F2D88F]" />
              <span className="font-semibold">{movie.imdbRating.toFixed(1)}</span>
            </div>
          ) : (
            <div />
          )}

          {movie.favorite && (
            <div
              className="px-2 py-0.5 rounded-full bg-[#161412]/85 backdrop-blur-xs border border-[#E36888]/50 text-[#E36888] shadow-xs flex items-center gap-1"
              title="Curated Favorite"
              aria-label="Favorite film"
            >
              <Heart className="w-3 h-3 fill-[#E36888] stroke-[#E36888]" />
              <span className="text-[10px] font-handwriting font-bold tracking-wide text-[#FAF6EE]">loved</span>
            </div>
          )}
        </div>
      </div>

      {/* Movie Details */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          {/* Release Year & Original Title if present */}
          <div className="flex items-center justify-between text-xs text-[#A89F8F] font-mono mb-1">
            <span className="text-[#F2D88F]/90">{movie.year}</span>
            {movie.countries && movie.countries.length > 0 && (
              <span className="truncate max-w-[55%] text-right text-[#968D7E]">
                {movie.countries.join(', ')}
              </span>
            )}
          </div>

          {/* Title with Vintage Display Font */}
          <h3 className="font-display text-lg text-[#FAF6EE] group-hover:text-[#F08C21] transition-colors line-clamp-2 leading-snug">
            {movie.title}
          </h3>

          {/* Original Title (if exists and differs) */}
          {movie.originalTitle && (
            <p className="text-xs italic text-[#A89F8F] mt-0.5 line-clamp-1 font-serif-vintage">
              {movie.originalTitle}
            </p>
          )}

          {/* Director(s) */}
          {directorsList && (
            <p className="text-xs text-[#C9C2B5] mt-2">
              <span className="text-[#877E71] font-mono text-[11px]">Dir.</span> {directorsList}
            </p>
          )}
        </div>

        {/* Genres if available */}
        {genresList.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {genresList.map((genre) => (
              <span
                key={genre}
                className="px-2 py-0.5 text-[11px] font-medium bg-[#221E1A] text-[#D5CEBF] rounded-lg border border-[#352F28] group-hover:border-[#4A4239] transition-colors"
              >
                {genre}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};
