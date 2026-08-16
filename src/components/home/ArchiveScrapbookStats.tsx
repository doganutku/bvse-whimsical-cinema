import React from 'react';
import { Movie, WatchlistMovie } from '../../types/movie';
import {
  SparkleDoodle,
  RibbonBowSticker,
  LittleButterflySticker,
  PressedBotanicalSprig,
  DaisyFlowerSticker,
} from '../WhimsicalDoodles';
import { Film, CheckCircle2, HelpCircle, Heart } from 'lucide-react';

interface ArchiveScrapbookStatsProps {
  movies: Movie[];
  watchlistMovies: WatchlistMovie[];
  onNavigateToCollection?: () => void;
  onNavigateToWatchlist?: () => void;
}

export const ArchiveScrapbookStats: React.FC<ArchiveScrapbookStatsProps> = ({
  movies,
  watchlistMovies,
  onNavigateToCollection,
  onNavigateToWatchlist,
}) => {
  // Dynamically calculate all numbers from actual datasets
  const favoritesCount = movies.length;
  const watchlistCount = watchlistMovies.length;
  const matchedCount = watchlistMovies.filter((m) => m.matchStatus === 'matched').length;
  const unmatchedCount = watchlistMovies.filter((m) => m.matchStatus === 'unmatched').length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SparkleDoodle size={16} color="#F08C21" />
          <h2 className="font-display text-xl text-[#FAF6EE] tracking-wide">
            Archive Scrapbook Ledger
          </h2>
        </div>
        <span className="text-xs text-[#F2D88F] font-handwriting text-base hidden sm:inline-block">
          every number calculated live from the catalog
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {/* Card 1: Curated Favorites (Blush #E36888) */}
        <div
          onClick={onNavigateToCollection}
          role={onNavigateToCollection ? 'button' : undefined}
          tabIndex={onNavigateToCollection ? 0 : undefined}
          onKeyDown={(e) => {
            if (onNavigateToCollection && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onNavigateToCollection();
            }
          }}
          className={`relative bg-[#1A1714] border border-[#3D262F] hover:border-[#E36888] rounded-2xl p-3 sm:p-5 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 shadow-xs hover:shadow-lg hover:shadow-[#E36888]/10 overflow-hidden ${
            onNavigateToCollection ? 'cursor-pointer' : ''
          }`}
        >
          <div className="absolute top-2 right-2 sm:top-2.5 sm:right-3 opacity-40 sm:opacity-80 group-hover:scale-110 group-hover:rotate-6 transition-transform pointer-events-none">
            <RibbonBowSticker size={22} color="#E36888" />
          </div>

          <div>
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#E36888] font-semibold flex items-center gap-1 sm:gap-1.5">
              <Heart className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-[#E36888] shrink-0" />
              <span>Curated Favorites</span>
            </span>
            <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FAF6EE] mt-1 group-hover:text-[#E36888] transition-colors">
              {favoritesCount}
            </div>
          </div>

          <div className="mt-2.5 pt-2 sm:mt-3 sm:pt-2.5 border-t border-[#2C2428] flex items-center justify-between text-[11px] sm:text-xs text-[#A89F8F]">
            <span className="font-serif-vintage italic text-[#D5CEBF] truncate mr-1">Masterpieces</span>
            <span className="font-mono text-[10px] text-[#E36888] group-hover:translate-x-0.5 transition-transform shrink-0 font-semibold">
              Explore →
            </span>
          </div>
        </div>

        {/* Card 2: Films on the Watchlist (Butter #F2D88F) */}
        <div
          onClick={onNavigateToWatchlist}
          role={onNavigateToWatchlist ? 'button' : undefined}
          tabIndex={onNavigateToWatchlist ? 0 : undefined}
          onKeyDown={(e) => {
            if (onNavigateToWatchlist && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onNavigateToWatchlist();
            }
          }}
          className={`relative bg-[#1A1714] border border-[#3A3224] hover:border-[#F2D88F] rounded-2xl p-3 sm:p-5 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 shadow-xs hover:shadow-lg hover:shadow-[#F2D88F]/10 overflow-hidden ${
            onNavigateToWatchlist ? 'cursor-pointer' : ''
          }`}
        >
          <div className="absolute top-2 right-2 sm:top-2.5 sm:right-3 opacity-40 sm:opacity-80 group-hover:scale-110 group-hover:-rotate-6 transition-transform pointer-events-none">
            <SparkleDoodle size={18} color="#F2D88F" />
          </div>

          <div>
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#F2D88F] font-semibold flex items-center gap-1 sm:gap-1.5">
              <Film className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#F2D88F] shrink-0" />
              <span>Watchlist</span>
            </span>
            <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FAF6EE] mt-1 group-hover:text-[#F2D88F] transition-colors">
              {watchlistCount.toLocaleString()}
            </div>
          </div>

          <div className="mt-2.5 pt-2 sm:mt-3 sm:pt-2.5 border-t border-[#2D2820] flex items-center justify-between text-[11px] sm:text-xs text-[#A89F8F]">
            <span className="font-serif-vintage italic text-[#D5CEBF] truncate mr-1">To be screened</span>
            <span className="font-mono text-[10px] text-[#F2D88F] group-hover:translate-x-0.5 transition-transform shrink-0 font-semibold">
              Browse →
            </span>
          </div>
        </div>

        {/* Card 3: TMDB Matched (Matcha #B4B534) */}
        <div className="relative bg-[#1A1714] border border-[#2B3524] hover:border-[#B4B534]/60 rounded-2xl p-3 sm:p-5 flex flex-col justify-between transition-all duration-300 shadow-xs hover:-translate-y-0.5 overflow-hidden">
          <div className="absolute top-2 right-2 sm:top-2.5 sm:right-3 opacity-40 sm:opacity-80 pointer-events-none">
            <PressedBotanicalSprig size={20} color="#B4B534" />
          </div>

          <div>
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#B4B534] font-semibold flex items-center gap-1 sm:gap-1.5">
              <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#B4B534] shrink-0" />
              <span>TMDB Matched</span>
            </span>
            <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FAF6EE] mt-1">
              {matchedCount.toLocaleString()}
            </div>
          </div>

          <div className="mt-2.5 pt-2 sm:mt-3 sm:pt-2.5 border-t border-[#232B1E] flex items-center justify-between text-[11px] sm:text-xs text-[#A89F8F]">
            <span className="font-serif-vintage italic text-[#D5CEBF] truncate mr-1">With artwork</span>
            <span className="font-mono text-[10px] text-[#B4B534] shrink-0 font-semibold">
              {Math.round((matchedCount / (watchlistCount || 1)) * 100)}%
            </span>
          </div>
        </div>

        {/* Card 4: Waiting for a Match (Sea #6698CC) */}
        <div className="relative bg-[#1A1714] border border-[#24303D] hover:border-[#6698CC]/60 rounded-2xl p-3 sm:p-5 flex flex-col justify-between transition-all duration-300 shadow-xs hover:-translate-y-0.5 overflow-hidden">
          <div className="absolute top-2 right-2 sm:top-2.5 sm:right-3 opacity-40 sm:opacity-80 pointer-events-none">
            <LittleButterflySticker size={18} color="#6698CC" accentColor="#F2D88F" />
          </div>

          <div>
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#6698CC] font-semibold flex items-center gap-1 sm:gap-1.5">
              <HelpCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#6698CC] shrink-0" />
              <span>Awaiting Match</span>
            </span>
            <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FAF6EE] mt-1">
              {unmatchedCount.toLocaleString()}
            </div>
          </div>

          <div className="mt-2.5 pt-2 sm:mt-3 sm:pt-2.5 border-t border-[#1C2630] flex items-center justify-between text-[11px] sm:text-xs text-[#A89F8F]">
            <span className="font-serif-vintage italic text-[#D5CEBF] truncate mr-1">Scrapbook logs</span>
            <span className="font-mono text-[10px] text-[#6698CC] shrink-0 font-semibold">
              {Math.round((unmatchedCount / (watchlistCount || 1)) * 100)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
