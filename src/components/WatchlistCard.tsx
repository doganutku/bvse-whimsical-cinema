import React, { useState } from 'react';
import { WatchlistMovie } from '../types/movie';
import { Film, Eye } from 'lucide-react';
import { SparkleDoodle, RibbonBowSticker, CherriesSticker } from './WhimsicalDoodles';

interface WatchlistCardProps {
  movie: WatchlistMovie;
  onSelect: (movie: WatchlistMovie) => void;
}

export const WatchlistCard: React.FC<WatchlistCardProps> = ({ movie, onSelect }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const hasPoster = Boolean(movie.posterPath) && !imageError;
  const posterUrl = movie.posterPath
    ? `https://image.tmdb.org/t/p/w500${movie.posterPath}`
    : null;

  return (
    <button
      type="button"
      id={`watchlist-card-${movie.id}`}
      onClick={() => onSelect(movie)}
      className="group flex flex-col text-left rounded-2xl transition-all duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F08C21]/70 cursor-pointer w-full"
      title={`${movie.title} (${movie.year ?? 'Year unknown'})`}
    >
      {/* Poster Container */}
      <div className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden bg-[#181513] border border-[#2D2822] group-hover:border-[#F08C21]/60 transition-all duration-300 shadow-xs group-hover:shadow-xl group-hover:shadow-[#F08C21]/10">
        {hasPoster && posterUrl ? (
          <>
            {/* Shimmer loading skeleton */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-[#1A1714] animate-pulse flex items-center justify-center">
                <Film className="w-5 h-5 text-[#4D453B] animate-spin" />
              </div>
            )}

            <img
              src={posterUrl}
              alt={`${movie.title} poster`}
              loading="lazy"
              decoding="async"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          /* Charming Vintage Paper Scrapbook Placeholder */
          <div className="w-full h-full flex flex-col items-center justify-between p-3.5 text-center bg-[#FAF6EE] text-[#201D1A] relative select-none border border-[#F2D88F]">
            {/* Tiny scrapbook washi tape at top */}
            <div className="w-10 h-3 bg-[#F2D88F]/70 rounded-xs -rotate-2 border border-[#F08C21]/30 shadow-2xs" />

            <div className="relative z-10 flex flex-col items-center gap-2 my-auto">
              <div className="w-9 h-9 rounded-full bg-[#FAF6EE] border border-[#E36888]/50 flex items-center justify-center text-[#E36888] shadow-xs group-hover:scale-110 group-hover:border-[#E36888] transition-all">
                <Film className="w-4 h-4" />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-center gap-1 text-xs font-handwriting font-bold text-[#E36888]">
                  <SparkleDoodle size={10} color="#F08C21" />
                  <span>Waiting for a poster…</span>
                </div>
                <span className="inline-block px-2 py-0.5 rounded-full text-[9px] font-mono tracking-wider uppercase font-semibold bg-[#201D1A] text-[#F2D88F]">
                  {movie.matchStatus === 'unmatched' ? 'Scrapbook Entry' : 'Poster Awaiting'}
                </span>
              </div>
            </div>

            {/* Tiny bottom doodle */}
            <div className="flex items-center justify-center gap-1 opacity-70">
              <SparkleDoodle size={8} color="#B4B534" />
              <span className="text-[9px] font-serif-vintage italic text-[#807667]">Bvse Archive</span>
              <SparkleDoodle size={8} color="#B4B534" />
            </div>
          </div>
        )}

        {/* Hover preview badge */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#161412]/90 backdrop-blur-xs border border-[#F2D88F]/40 rounded-lg p-1.5 text-[#F2D88F] shadow-md">
          <Eye className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Card Minimal Metadata */}
      <div className="pt-2 px-0.5 space-y-0.5">
        <h3 className="text-xs sm:text-sm font-medium text-[#FAF6EE] group-hover:text-[#F08C21] transition-colors line-clamp-2 leading-snug">
          {movie.title}
        </h3>
        <p className="text-[11px] sm:text-xs text-[#A89F8F] font-mono">
          {movie.year ? movie.year : '—'}
        </p>
      </div>
    </button>
  );
};

