import React from 'react';
import { Film, Heart, Eye, Sparkles } from 'lucide-react';
import { RibbonBowSticker, SparkleDoodle } from './WhimsicalDoodles';

interface NavbarProps {
  currentPage: 'home' | 'collection' | 'watchlist' | 'dev-posters';
  onNavigate: (page: 'home' | 'collection' | 'watchlist') => void;
  totalMoviesCount: number;
  totalWatchlistCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  totalMoviesCount,
  totalWatchlistCount,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#161412]/95 backdrop-blur-md border-b border-[#2C2722] text-[#FAF6EE]">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-15 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-2">
        {/* Brand / Logo */}
        <button
          id="nav-brand-btn"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 sm:gap-2.5 text-left group transition-all focus:outline-none shrink-0 cursor-pointer min-h-[44px]"
        >
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#221E1A] border border-[#F2D88F]/40 flex items-center justify-center text-[#F08C21] group-hover:border-[#F08C21] group-hover:scale-105 transition-all shadow-xs shrink-0">
            <Film className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <SparkleDoodle size={10} className="absolute -top-1 -right-1 text-[#F2D88F]" />
          </div>
          <div className="min-w-0">
            <span className="font-display text-sm sm:text-base lg:text-lg tracking-tight block text-[#FAF6EE] group-hover:text-[#F2D88F] transition-colors whitespace-nowrap">
              <span className="hidden sm:inline">Bvse's Whimsical Cinema</span>
              <span className="sm:hidden">Bvse's Cinema</span>
            </span>
            <span className="hidden md:block text-[11px] text-[#F2D88F]/80 font-handwriting -mt-1 tracking-wide truncate">
              a personal film archive & diary
            </span>
          </div>
        </button>

        {/* Navigation Links */}
        <nav className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          <button
            id="nav-link-home"
            onClick={() => onNavigate('home')}
            className={`px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer min-h-[38px] sm:min-h-[40px] flex items-center justify-center ${
              currentPage === 'home'
                ? 'bg-[#28231E] text-[#F2D88F] shadow-xs border border-[#F2D88F]/40'
                : 'text-[#C9C2B5] hover:text-[#FAF6EE] hover:bg-[#201D1A]'
            }`}
          >
            Home
          </button>

          <button
            id="nav-link-favorites"
            onClick={() => onNavigate('collection')}
            className={`px-2 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer min-h-[38px] sm:min-h-[40px] ${
              currentPage === 'collection'
                ? 'bg-[#28231E] text-[#E36888] shadow-xs border border-[#E36888]/40'
                : 'text-[#C9C2B5] hover:text-[#FAF6EE] hover:bg-[#201D1A]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 shrink-0 ${currentPage === 'collection' ? 'text-[#E36888] fill-[#E36888]/40' : 'text-[#C9C2B5]'}`} />
            <span className="hidden sm:inline">Favorites</span>
            <span className="sm:hidden text-xs">Favs</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] sm:text-[11px] font-mono bg-[#161412] text-[#F2D88F] border border-[#3D362D] font-bold shrink-0">
              {totalMoviesCount}
            </span>
          </button>

          <button
            id="nav-link-watchlist"
            onClick={() => onNavigate('watchlist')}
            className={`px-2 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer min-h-[38px] sm:min-h-[40px] ${
              currentPage === 'watchlist'
                ? 'bg-[#28231E] text-[#F08C21] shadow-xs border border-[#F08C21]/40'
                : 'text-[#C9C2B5] hover:text-[#FAF6EE] hover:bg-[#201D1A]'
            }`}
          >
            <Eye className={`w-3.5 h-3.5 shrink-0 ${currentPage === 'watchlist' ? 'text-[#F08C21]' : 'text-[#C9C2B5]'}`} />
            <span className="hidden sm:inline">Watchlist</span>
            <span className="sm:hidden text-xs">Watch</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] sm:text-[11px] font-mono bg-[#161412] text-[#F2D88F] border border-[#3D362D] font-bold shrink-0">
              {totalWatchlistCount.toLocaleString()}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
};
