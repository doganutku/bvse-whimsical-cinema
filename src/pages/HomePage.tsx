import React from 'react';
import { Movie, WatchlistMovie } from '../types/movie';
import { ArchiveScrapbookStats } from '../components/home/ArchiveScrapbookStats';
import { CuratorNoteCard } from '../components/home/CuratorNoteCard';
import { FeaturedMovieScrapbook } from '../components/home/FeaturedMovieScrapbook';
import { FavoritesScrapbookGrid } from '../components/home/FavoritesScrapbookGrid';
import { WatchlistPreviewSection } from '../components/home/WatchlistPreviewSection';
import { LetterboxdArchiveNote } from '../components/home/LetterboxdArchiveNote';
import {
  SparkleDoodle,
  RibbonBowSticker,
  CherriesSticker,
  StrawberrySticker,
  DaisyFlowerSticker,
  VintageFawnBadge,
  VintageTicketStamp,
  VintageWashiTape,
  HandDrawnArrowDoodle,
} from '../components/WhimsicalDoodles';
import { Film, Heart, ArrowRight, Sparkles } from 'lucide-react';

interface HomePageProps {
  movies: Movie[];
  watchlistMovies?: WatchlistMovie[];
  onNavigateToCollection: () => void;
  onNavigateToWatchlist?: () => void;
  onSelectMovie: (movie: Movie) => void;
  onSelectWatchlistMovie?: (movie: WatchlistMovie) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  movies,
  watchlistMovies = [],
  onNavigateToCollection,
  onNavigateToWatchlist = onNavigateToCollection,
  onSelectMovie,
  onSelectWatchlistMovie = () => {},
}) => {
  return (
    <div className="space-y-8 sm:space-y-16 pb-12 sm:pb-16">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION: PERSONAL CINEMA SCRAPBOOK TITLE & AMBIENCE               */}
      {/* ========================================================================= */}
      <section className="relative bg-[#1A1714] border border-[#2D2822] rounded-3xl p-5 sm:p-10 lg:p-14 overflow-hidden shadow-xl">
        {/* Soft Dreamy Ambient Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F08C21]/8 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#E36888]/8 rounded-full blur-3xl pointer-events-none -mb-20" />
        <div className="absolute top-1/2 left-1/3 w-60 h-60 bg-[#F2D88F]/5 rounded-full blur-3xl pointer-events-none" />

        {/* Decorative Scrapbook Stickers Floating in Background */}
        <div className="absolute top-6 right-8 hidden md:block rotate-6 hover:rotate-12 transition-transform select-none">
          <VintageFawnBadge size={46} />
        </div>
        <div className="absolute bottom-6 right-12 hidden lg:block -rotate-12 hover:-rotate-6 transition-transform select-none">
          <CherriesSticker size={34} />
        </div>
        <div className="absolute top-8 left-8 hidden sm:block -rotate-6 select-none opacity-85">
          <DaisyFlowerSticker size={24} />
        </div>

        <div className="max-w-3xl relative z-10 space-y-3.5 sm:space-y-4">
          {/* Scrapbook Badge Header */}
          <div className="flex flex-wrap items-center gap-2 mb-1 sm:mb-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#241F1A] text-[#F2D88F] text-xs font-medium border border-[#3D362D]">
              <SparkleDoodle size={12} color="#F08C21" />
              <span className="font-handwriting text-sm sm:text-base text-[#F2D88F]">A Private Cinema Scrapbook</span>
            </div>
            <VintageTicketStamp text="EST. 2026" />
          </div>

          <h1
            id="home-title"
            className="font-display text-3xl sm:text-5xl lg:text-6xl text-[#FAF6EE] leading-[1.1] tracking-tight"
          >
            Bvse's Whimsical Cinema
          </h1>

          <p
            id="home-subtitle"
            className="text-base sm:text-xl text-[#D5CEBF] font-serif-vintage italic leading-relaxed pt-0.5 sm:pt-1"
          >
            A little archive of films worth remembering.
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#A89F8F]">
            <span className="font-handwriting text-base sm:text-lg text-[#E36888] font-bold flex items-center gap-1.5">
              <span>decorated with ribbons, curiosity & avant-garde favorites</span>
              <RibbonBowSticker size={18} color="#E36888" className="inline" />
            </span>
          </div>

          {/* Action Row */}
          <div className="pt-3 sm:pt-4 flex flex-col xs:flex-row items-stretch xs:items-center gap-3 sm:gap-4">
            <button
              id="explore-collection-btn"
              onClick={onNavigateToCollection}
              className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded-2xl bg-[#F08C21] hover:bg-[#ff9c38] text-[#141210] font-bold text-sm transition-all duration-150 shadow-md hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#F08C21]/60 cursor-pointer min-h-[44px]"
            >
              <span>Open the 20 Favorites</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="explore-watchlist-btn"
              onClick={onNavigateToWatchlist}
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl bg-[#241F1A] hover:bg-[#2F2922] text-[#FAF6EE] hover:text-[#F2D88F] font-semibold text-sm border border-[#3D362D] transition-all duration-150 focus:outline-none cursor-pointer min-h-[44px]"
            >
              <Film className="w-4 h-4 text-[#F2D88F]" />
              <span>Explore {watchlistMovies.length.toLocaleString()} Watchlist</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. PERSONAL ARCHIVE INTRODUCTION (HANDWRITTEN CURATOR NOTE CARD)          */}
      {/* ========================================================================= */}
      <section className="relative">
        <CuratorNoteCard
          heading="A Note from the Curator"
          note="A collection of films she loves, films she wants to see, and films that somehow found their way here."
          subtext="Every film in this archive was cataloged by hand — from kaleidoscope Czechoslovak fairy tales and stop-motion fables to quiet midnight French mysteries."
          signature="— Bvse, Archivist & Film Lover"
          sticker="flower"
          tapeColor="#F2D88F"
        />
      </section>

      {/* ========================================================================= */}
      {/* 3. DYNAMIC SCRAPBOOK STATISTICS (CALCULATED LIVE)                         */}
      {/* ========================================================================= */}
      <section>
        <ArchiveScrapbookStats
          movies={movies}
          watchlistMovies={watchlistMovies}
          onNavigateToCollection={onNavigateToCollection}
          onNavigateToWatchlist={onNavigateToWatchlist}
        />
      </section>

      {/* ========================================================================= */}
      {/* 4. FEATURED SPOTLIGHT FILM & "WHY SHE LOVES IT" MOMENT                    */}
      {/* ========================================================================= */}
      <section>
        <FeaturedMovieScrapbook
          movies={movies}
          onSelectMovie={onSelectMovie}
        />
      </section>

      {/* ========================================================================= */}
      {/* 5. CURATED FAVORITES SHELF ("FILMS SHE KEEPS CLOSE")                      */}
      {/* ========================================================================= */}
      <section>
        <FavoritesScrapbookGrid
          movies={movies}
          onSelectMovie={onSelectMovie}
          onNavigateToCollection={onNavigateToCollection}
        />
      </section>

      {/* ========================================================================= */}
      {/* 6. WATCHLIST INTRODUCTION & "PICK A FILM FOR ME" ORACLE                   */}
      {/* ========================================================================= */}
      {watchlistMovies.length > 0 && (
        <section>
          <WatchlistPreviewSection
            watchlistMovies={watchlistMovies}
            onSelectWatchlistMovie={onSelectWatchlistMovie}
            onNavigateToWatchlist={onNavigateToWatchlist}
          />
        </section>
      )}

      {/* ========================================================================= */}
      {/* 7. LETTERBOXD CONNECTION NOTE (PROVENANCE & SCRAPBOOK LOG)                */}
      {/* ========================================================================= */}
      <section>
        <LetterboxdArchiveNote
          totalWatchlistCount={watchlistMovies.length}
          onNavigateToWatchlist={onNavigateToWatchlist}
        />
      </section>
    </div>
  );
};
