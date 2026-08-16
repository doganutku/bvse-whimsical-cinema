import React, { useState } from 'react';
import { WatchlistMovie } from '../../types/movie';
import {
  Film,
  Eye,
  Shuffle,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  SparkleDoodle,
  VintageTicketStamp,
  OracleMagicWandDoodle,
  DaisyFlowerSticker,
  VintageWashiTape,
} from '../WhimsicalDoodles';

interface OracleResultCardProps {
  movie: WatchlistMovie;
  oraclePhrase: string;
  isConsulting: boolean;
  onOpenFilm: (movie: WatchlistMovie) => void;
  onTryAnother: () => void;
  onReset: () => void;
}

export const OracleResultCard: React.FC<OracleResultCardProps> = ({
  movie,
  oraclePhrase,
  isConsulting,
  onOpenFilm,
  onTryAnother,
  onReset,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const isMatched = movie.matchStatus === 'matched';
  const posterUrl = isMatched && movie.posterPath && !imageError
    ? `https://image.tmdb.org/t/p/w500${movie.posterPath}`
    : null;

  return (
    <div
      role="region"
      aria-label="Oracle of Cinema Recommendation"
      aria-live="polite"
      className="relative w-full bg-gradient-to-br from-[#1E1A16] via-[#26201A] to-[#181513] border border-[#F2D88F]/40 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl overflow-hidden transition-all duration-300 animate-fade-in"
    >
      {/* Whimsical aura & ambient lighting */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#F08C21]/15 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#E36888]/10 rounded-full blur-2xl pointer-events-none" />

      {/* Top washi tape accent centered */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <VintageWashiTape color="#F08C21" />
      </div>

      {/* Card Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[#3D3325] pb-3 mb-4 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <VintageTicketStamp text="TONIGHT'S FORTUNE REEL" />
          <span className="font-handwriting text-base sm:text-lg font-bold text-[#E36888] tracking-wide flex items-center gap-1">
            <SparkleDoodle size={14} color="#F08C21" />
            <span>"{oraclePhrase}"</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onReset}
          aria-label="Dismiss oracle recommendation"
          className="p-1.5 rounded-lg text-[#8F8678] hover:text-[#FAF6EE] hover:bg-[#2D261F] transition-colors cursor-pointer shrink-0 focus:outline-none focus:ring-2 focus:ring-[#F08C21]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Content Body */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
        {/* Poster / Scrapbook Polaroid Thumbnail */}
        <div className="shrink-0 w-28 sm:w-32 aspect-[2/3] rounded-xl sm:rounded-2xl overflow-hidden bg-[#141210] border-2 border-[#3D3325] shadow-lg relative group">
          {posterUrl ? (
            <>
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
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </>
          ) : (
            /* Whimsical Scrapbook paper placeholder */
            <div className="w-full h-full flex flex-col items-center justify-between p-2.5 text-center bg-[#FAF6EE] text-[#201D1A] select-none border border-[#F2D88F]">
              <div className="w-8 h-2 bg-[#F2D88F] rounded-xs -rotate-2 border border-[#F08C21]/30 shadow-2xs" />
              <div className="flex flex-col items-center gap-1 my-auto">
                <div className="w-7 h-7 rounded-full bg-[#FAF6EE] border border-[#E36888]/60 flex items-center justify-center text-[#E36888] shadow-xs">
                  <Film className="w-3.5 h-3.5" />
                </div>
                <span className="text-[10px] font-handwriting font-bold text-[#E36888] leading-tight">
                  Awaiting Poster
                </span>
                <span className="px-1.5 py-0.5 rounded-full text-[8px] font-mono uppercase bg-[#201D1A] text-[#F2D88F]">
                  Archive Entry
                </span>
              </div>
              <div className="flex items-center justify-center gap-1 opacity-75">
                <SparkleDoodle size={6} color="#B4B534" />
                <span className="text-[8px] font-serif-vintage italic text-[#807667]">Bvse</span>
                <SparkleDoodle size={6} color="#B4B534" />
              </div>
            </div>
          )}
        </div>

        {/* Movie Info & Actions */}
        <div className="flex-1 space-y-3 text-center sm:text-left w-full">
          <div>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
              {isMatched ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#182315] text-[#B4B534] border border-[#394925] text-xs font-mono font-medium">
                  <CheckCircle2 className="w-3 h-3 text-[#B4B534]" />
                  <span>TMDB Matched</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#2A181C] text-[#E36888] border border-[#522932] text-xs font-mono font-medium">
                  <HelpCircle className="w-3 h-3 text-[#E36888]" />
                  <span>Scrapbook Log Entry</span>
                </span>
              )}

              {movie.year && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#161412] text-[#F2D88F] text-xs font-mono border border-[#3D3325]">
                  {movie.year}
                </span>
              )}
            </div>

            <h3
              id="oracle-selected-movie-title"
              className="font-display text-xl sm:text-2xl text-[#FAF6EE] leading-tight"
            >
              {movie.title}
            </h3>

            <p className="text-xs sm:text-sm text-[#B8B0A2] font-serif-vintage italic mt-1.5 max-w-xl">
              Drawn from Bvse's 1,981-film archive. Dim the lights, prepare a warm beverage, and let this cinematic story unfold.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
            <button
              id="oracle-open-film-btn"
              type="button"
              onClick={() => onOpenFilm(movie)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F08C21] to-[#f4a042] hover:from-[#ff9c38] hover:to-[#f5ab56] text-[#141210] font-bold text-sm shadow-md hover:shadow-lg hover:shadow-[#F08C21]/20 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#F08C21]"
            >
              <Eye className="w-4 h-4 text-[#141210]" />
              <span>Open Film Dossier</span>
            </button>

            <button
              id="oracle-try-another-btn"
              type="button"
              onClick={onTryAnother}
              disabled={isConsulting}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#241F1A] hover:bg-[#2F2922] text-[#F2D88F] hover:text-[#FAF6EE] border border-[#473D30] font-semibold text-xs sm:text-sm transition-all cursor-pointer min-h-[44px] disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[#F2D88F]"
            >
              <Shuffle className={`w-3.5 h-3.5 text-[#F08C21] ${isConsulting ? 'animate-spin' : ''}`} />
              <span>{isConsulting ? 'Consulting archive…' : 'Try Another Film'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
