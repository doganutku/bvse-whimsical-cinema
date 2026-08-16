import React, { useState, useRef, useEffect } from 'react';
import { WatchlistMovie } from '../../types/movie';
import { WatchlistCard } from '../WatchlistCard';
import { OracleResultCard } from './OracleResultCard';
import {
  SparkleDoodle,
  RibbonBowSticker,
  CherriesSticker,
  VintageTicketStamp,
  DaisyFlowerSticker,
  OracleMagicWandDoodle,
  HandDrawnStarDoodle,
} from '../WhimsicalDoodles';
import { Film, Eye, Shuffle, ArrowRight, Sparkles, CheckCircle2, HelpCircle } from 'lucide-react';

interface WatchlistPreviewSectionProps {
  watchlistMovies: WatchlistMovie[];
  onSelectWatchlistMovie: (movie: WatchlistMovie) => void;
  onNavigateToWatchlist: () => void;
}

const ORACLE_PHRASES = [
  "The archive has whispered a title.",
  "Tonight, the reel chooses for you.",
  "A forgotten frame is waiting.",
  "This one has been waiting patiently.",
  "The cinema gods have spoken.",
  "Your next screening has found you.",
  "Perhaps this is the one for tonight.",
  "A curious little film has crossed your path.",
];

export const WatchlistPreviewSection: React.FC<WatchlistPreviewSectionProps> = ({
  watchlistMovies,
  onSelectWatchlistMovie,
  onNavigateToWatchlist,
}) => {
  const [isConsulting, setIsConsulting] = useState(false);
  const [oracleMovie, setOracleMovie] = useState<WatchlistMovie | null>(null);
  const [oraclePhrase, setOraclePhrase] = useState<string>(ORACLE_PHRASES[0]);
  const [previousMovieId, setPreviousMovieId] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Dynamic calculations directly from dataset
  const totalCount = watchlistMovies.length;
  const matchedCount = watchlistMovies.filter((m) => m.matchStatus === 'matched').length;
  const unmatchedCount = watchlistMovies.filter((m) => m.matchStatus === 'unmatched').length;

  // Curate a delightful preview sample of 8 films (including matched & charming unmatched)
  const previewSlice = watchlistMovies.slice(0, 8);

  // Playful "Oracle of Cinema" discovery ritual
  const handlePickOracle = () => {
    if (watchlistMovies.length === 0 || isConsulting) return;
    setIsConsulting(true);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Check for user's reduced motion preference
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animationDelay = prefersReducedMotion ? 120 : 550;

    // Pick candidate, avoiding immediate identical repeat
    const candidates =
      watchlistMovies.length > 1 && previousMovieId
        ? watchlistMovies.filter((m) => m.id !== previousMovieId)
        : watchlistMovies;

    const randomIndex = Math.floor(Math.random() * candidates.length);
    const chosen = candidates[randomIndex];

    // Pick a deterministic/random oracle phrase
    const randomPhraseIndex = Math.floor(Math.random() * ORACLE_PHRASES.length);
    const phrase = ORACLE_PHRASES[randomPhraseIndex];

    // Brief discovery ritual delay
    timerRef.current = setTimeout(() => {
      setOracleMovie(chosen);
      setOraclePhrase(phrase);
      setPreviousMovieId(chosen.id);
      setIsConsulting(false);
    }, animationDelay);
  };

  const handleResetOracle = () => {
    setOracleMovie(null);
  };

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#2C2722] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#241F1A] text-[#F2D88F] text-xs font-medium border border-[#3D362D]">
              <Film className="w-3 h-3 text-[#F08C21]" />
              <span className="font-handwriting text-sm font-bold">Letterboxd Catalog</span>
            </span>
            <span className="text-xs font-mono text-[#8F8678]">
              {totalCount.toLocaleString()} films logged
            </span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl text-[#FAF6EE] tracking-tight">
            Films Waiting for Their Turn
          </h2>
          <p className="text-sm text-[#A89F8F] font-serif-vintage italic mt-1">
            From Bvse's Letterboxd watchlist — {totalCount.toLocaleString()} cinematic discoveries waiting to be screened.
          </p>
        </div>

        <button
          id="view-all-watchlist-top-btn"
          onClick={onNavigateToWatchlist}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2D88F] hover:text-[#FAF6EE] transition-colors group cursor-pointer self-start sm:self-auto"
        >
          <span>Browse all {totalCount.toLocaleString()} Watchlist</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* "Oracle of Cinema" Discovery Experience */}
      {isConsulting ? (
        /* Discovery Ritual State */
        <div
          role="status"
          aria-live="polite"
          className="relative bg-gradient-to-r from-[#1E1A16] via-[#2A221A] to-[#1A1714] border border-[#F08C21]/60 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden flex flex-col items-center justify-center text-center gap-4 min-h-[160px]"
        >
          <div className="absolute inset-0 bg-[#F08C21]/5 animate-pulse pointer-events-none" />
          <div className="relative z-10 flex items-center justify-center gap-3 text-[#F08C21]">
            <Sparkles className="w-6 h-6 animate-spin text-[#F08C21]" />
            <VintageTicketStamp text="CONSULTING ARCHIVE" />
            <Sparkles className="w-6 h-6 animate-spin text-[#F2D88F]" />
          </div>
          <div className="relative z-10 space-y-1">
            <h3 className="font-display text-xl sm:text-2xl text-[#FAF6EE] tracking-wide animate-pulse">
              Letting the archive decide…
            </h3>
            <p className="font-handwriting text-base text-[#F2D88F] italic">
              ✦ Unrolling 1,981 vintage reels from Bvse's catalog ✦
            </p>
          </div>
        </div>
      ) : oracleMovie ? (
        /* Oracle Result Card */
        <OracleResultCard
          movie={oracleMovie}
          oraclePhrase={oraclePhrase}
          isConsulting={isConsulting}
          onOpenFilm={onSelectWatchlistMovie}
          onTryAnother={handlePickOracle}
          onReset={handleResetOracle}
        />
      ) : (
        /* Initial Oracle Invitation Card */
        <div className="relative bg-gradient-to-r from-[#1E1A16] via-[#241E18] to-[#1A1714] border border-[#3D3325] rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-lg overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-5">
          {/* Soft sparkle aura */}
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#F08C21]/10 rounded-full blur-2xl pointer-events-none" />

          {/* Subtle decorative wand in corner */}
          <div className="absolute top-3 right-4 opacity-75 hidden sm:block pointer-events-none">
            <OracleMagicWandDoodle size={28} />
          </div>

          <div className="space-y-1.5 text-center sm:text-left w-full sm:w-auto">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <VintageTicketStamp text="ORACLE OF CINEMA" />
              <span className="text-xs font-handwriting text-base text-[#E36888] font-bold">
                let the archive decide
              </span>
            </div>

            <h3 className="font-display text-lg sm:text-2xl text-[#FAF6EE]">
              Indecisive about tonight's screening?
            </h3>
            <p className="text-xs sm:text-sm text-[#B8B0A2] font-serif-vintage italic max-w-xl">
              "I don't know what you're in the mood for either. Close your eyes, tap the ticket, and let fate pull a reel from the 1,981 catalog."
            </p>
          </div>

          <div className="w-full sm:w-auto shrink-0 flex flex-col items-center sm:items-end gap-2 relative z-10">
            <button
              id="pick-a-film-for-me-btn"
              onClick={handlePickOracle}
              disabled={isConsulting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded-2xl bg-gradient-to-r from-[#F08C21] to-[#f4a042] hover:from-[#ff9c38] hover:to-[#f5ab56] text-[#141210] font-bold text-sm shadow-lg hover:shadow-xl hover:shadow-[#F08C21]/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-[#F08C21] min-h-[44px]"
            >
              <Sparkles className="w-4 h-4 text-[#141210]" />
              <span>✦ Pick a Film for Me</span>
            </button>
          </div>
        </div>
      )}

      {/* Watchlist Preview Grid (8 cards) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[11px] sm:text-xs text-[#8F8678] font-mono">
          <span className="flex items-center gap-1 sm:gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#B4B534] shrink-0" />
            <span>{matchedCount.toLocaleString()} with artwork</span>
          </span>
          <span className="flex items-center gap-1 sm:gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-[#E36888] shrink-0" />
            <span>{unmatchedCount.toLocaleString()} logs</span>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3.5">
          {previewSlice.map((movie) => (
            <WatchlistCard
              key={movie.id}
              movie={movie}
              onSelect={onSelectWatchlistMovie}
            />
          ))}
        </div>
      </div>

      {/* Bottom CTA Card */}
      <div className="bg-[#141210] border border-[#2D2822] rounded-2xl p-3.5 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 text-left">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1C1815] border border-[#3D362D] flex items-center justify-center text-[#F2D88F] shrink-0">
            <Film className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h4 className="font-display text-sm sm:text-base text-[#FAF6EE]">
              Explore the Complete 1,981 Watchlist Catalog
            </h4>
            <p className="text-xs text-[#8F8678] font-mono">
              Live search, release year filter, matched/unmatched toggles, and A–Z sorting.
            </p>
          </div>
        </div>

        <button
          onClick={onNavigateToWatchlist}
          className="px-4 sm:px-5 py-2.5 rounded-xl bg-[#F2D88F] hover:bg-[#ffe39c] text-[#161412] text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer flex items-center justify-center gap-2 shadow-sm min-h-[44px]"
        >
          <span>Open Full Watchlist Archive</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
