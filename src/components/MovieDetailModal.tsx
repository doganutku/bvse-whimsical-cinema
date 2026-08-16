import React, { useEffect, useState } from 'react';
import { Movie, WatchlistMovie } from '../types/movie';
import {
  X,
  Calendar,
  Clock,
  Globe,
  User,
  PenTool,
  Camera,
  Building2,
  Users,
  Star,
  Heart,
  Quote,
  Eye,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  Film,
} from 'lucide-react';
import { MoviePoster } from './MoviePoster';
import {
  SparkleDoodle,
  RibbonBowSticker,
  CherriesSticker,
  StrawberrySticker,
  VintageTicketStamp,
} from './WhimsicalDoodles';

export function isWatchlistMovie(item: Movie | WatchlistMovie): item is WatchlistMovie {
  return 'letterboxdUrl' in item;
}

interface MovieDetailModalProps {
  movie: Movie | WatchlistMovie | null;
  onClose: () => void;
}

export const MovieDetailModal: React.FC<MovieDetailModalProps> = ({
  movie,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (movie) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [movie, onClose]);

  if (!movie) return null;

  const isWatchlist = isWatchlistMovie(movie);

  return (
    <div
      id="movie-detail-backdrop"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0E0C0B]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="movie-detail-title"
    >
      <div
        id={`movie-detail-modal-${movie.id}`}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#1A1714] border border-[#2D2822] rounded-3xl shadow-2xl overflow-hidden my-auto text-[#FAF6EE] max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2C2722] bg-[#161412]/95 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#8F8678]">
              {isWatchlist ? `Watchlist #${movie.id}` : `Curated #${movie.id}`}
            </span>
            {isWatchlist ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium bg-[#241F1A] text-[#F2D88F] border border-[#3D362D]">
                <Eye className="w-3 h-3 text-[#F08C21]" />
                Watchlist
              </span>
            ) : (
              movie.favorite && (
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium bg-[#2E1A22] text-[#E36888] border border-[#E36888]/40">
                  <Heart className="w-3 h-3 fill-[#E36888] stroke-[#E36888]" />
                  Curated Favorite
                </span>
              )
            )}
          </div>
          <button
            id="close-movie-detail-btn"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-xl text-[#8F8678] hover:text-[#FAF6EE] hover:bg-[#28231E] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F08C21]/50 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {isWatchlist ? (
            <WatchlistMovieDetailContent movie={movie} />
          ) : (
            <FavoriteMovieDetailContent movie={movie} />
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-[#2C2722] bg-[#161412]/95 flex items-center justify-between">
          <div className="text-xs text-[#7D7467] hidden sm:block font-handwriting text-sm">
            {isWatchlist ? 'Letterboxd Cinematic Archive' : "Bvse's Whimsical Cinema Collection"}
          </div>
          <button
            id="close-modal-footer-btn"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#241F1A] text-[#FAF6EE] hover:bg-[#2E2822] hover:text-[#F08C21] text-sm font-medium border border-[#3D362D] transition-colors focus:outline-none ml-auto cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Watchlist Film Presentation Adapter
 */
const WatchlistMovieDetailContent: React.FC<{ movie: WatchlistMovie }> = ({ movie }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const isMatched = movie.matchStatus === 'matched';
  const hasPoster = Boolean(movie.posterPath) && !imageError;
  const posterUrl = movie.posterPath
    ? `https://image.tmdb.org/t/p/w500${movie.posterPath}`
    : null;

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Title & Quick Meta */}
      <div>
        <h2
          id="movie-detail-title"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF6EE] leading-tight"
        >
          {movie.title}
        </h2>

        <div className="flex flex-wrap items-center gap-2 mt-3 text-xs font-medium text-[#C9C2B5]">
          {/* Year */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#141210] border border-[#2D2822] text-[#D5CEBF] font-mono">
            <Calendar className="w-3.5 h-3.5 text-[#F08C21]" />
            {movie.year ? movie.year : 'Year unlisted'}
          </span>

          {/* Match Status */}
          {isMatched ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#141210] border border-[#2D2822] text-[#B4B534]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#B4B534]" />
              Matched TMDB
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#141210] border border-[#24303D] text-[#6698CC] font-mono text-[11px] uppercase tracking-wider font-semibold">
              <HelpCircle className="w-3.5 h-3.5 text-[#6698CC]" />
              Unmatched Entry
            </span>
          )}

          {/* TMDB ID Chip (if matched) */}
          {movie.tmdbId && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#141210] border border-[#2D2822] text-[#8F8678] font-mono">
              TMDB #{movie.tmdbId}
            </span>
          )}
        </div>
      </div>

      {/* Poster Display */}
      <div className="w-full flex justify-center py-2">
        <div className="w-48 sm:w-56 aspect-[2/3] rounded-2xl overflow-hidden border border-[#2D2822] shadow-2xl bg-[#141210] relative">
          {hasPoster && posterUrl ? (
            <>
              {!imageLoaded && (
                <div className="absolute inset-0 bg-[#1A1714] animate-pulse flex items-center justify-center">
                  <Film className="w-6 h-6 text-[#4D453B] animate-spin" />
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
            /* Whimsical Charming Scrapbook Placeholder */
            <div className="w-full h-full flex flex-col items-center justify-between p-5 text-center bg-[#FAF6EE] text-[#201D1A] relative select-none border border-[#F2D88F]">
              <div className="w-14 h-3.5 bg-[#F2D88F]/80 rounded-xs -rotate-2 border border-[#F08C21]/30 shadow-2xs" />

              <div className="relative z-10 flex flex-col items-center gap-3 my-auto">
                <div className="w-12 h-12 rounded-full bg-[#FAF6EE] border border-[#E36888] flex items-center justify-center text-[#E36888] shadow-xs">
                  <Film className="w-6 h-6" />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-center gap-1.5 text-sm font-handwriting font-bold text-[#E36888]">
                    <SparkleDoodle size={14} color="#F08C21" />
                    <span>Waiting for a poster…</span>
                  </div>
                  <p className="text-xs text-[#7A7163] max-w-[170px] leading-relaxed font-serif-vintage italic">
                    {movie.matchStatus === 'unmatched'
                      ? 'Archived Letterboxd entry without standalone poster'
                      : 'Poster awaiting TMDB archive link'}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-1 opacity-75">
                <SparkleDoodle size={10} color="#B4B534" />
                <span className="text-[10px] font-mono uppercase text-[#807667]">Bvse Archive</span>
                <SparkleDoodle size={10} color="#B4B534" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* External References Section */}
      <div className="space-y-2.5 pt-1">
        <h4 className="text-xs uppercase tracking-wider text-[#8F8678] font-semibold font-mono">
          External References
        </h4>

        <div className="flex flex-col sm:flex-row gap-2.5">
          {/* Letterboxd Link */}
          <a
            id="watchlist-detail-letterboxd-btn"
            href={movie.letterboxdUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#241F1A] hover:bg-[#2F2922] text-[#FAF6EE] hover:text-[#F08C21] border border-[#3D362D] hover:border-[#F08C21]/60 font-medium text-sm transition-all shadow-xs group"
          >
            <ExternalLink className="w-4 h-4 text-[#F08C21] group-hover:scale-110 transition-transform" />
            <span>View on Letterboxd</span>
          </a>

          {/* TMDB Link (Matched movies only) */}
          {movie.tmdbId && isMatched && (
            <a
              id="watchlist-detail-tmdb-btn"
              href={`https://www.themoviedb.org/movie/${movie.tmdbId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#241F1A] hover:bg-[#2F2922] text-[#FAF6EE] hover:text-[#6698CC] border border-[#3D362D] hover:border-[#6698CC]/60 font-medium text-sm transition-all shadow-xs group"
            >
              <ExternalLink className="w-4 h-4 text-[#6698CC] group-hover:scale-110 transition-transform" />
              <span>View on TMDB</span>
            </a>
          )}
        </div>
      </div>

      {/* Archive Context Box */}
      <div className="bg-[#141210] p-4 rounded-2xl border border-[#2D2822] text-xs text-[#A89F8F] leading-relaxed">
        <p className="flex items-center gap-2 text-[#FAF6EE] font-medium mb-1">
          <Film className="w-3.5 h-3.5 text-[#F08C21]" />
          <span>Letterboxd Watchlist Entry</span>
        </p>
        This film is part of Bvse's personal Letterboxd watchlist, cataloged and waiting to be screened.
      </div>
    </div>
  );
};

/**
 * Favorite Film Presentation Adapter (Preserves 100% of existing metadata and behavior)
 */
const FavoriteMovieDetailContent: React.FC<{ movie: Movie }> = ({ movie }) => {
  const hasOriginalTitle = Boolean(movie.originalTitle && movie.originalTitle.trim().length > 0);
  const hasDirectors = Boolean(movie.directors && movie.directors.length > 0);
  const hasCountries = Boolean(movie.countries && movie.countries.length > 0);
  const hasRuntime = typeof movie.runtime === 'number' && movie.runtime > 0;
  const hasGenres = Boolean(movie.genres && movie.genres.length > 0);
  const hasWriters = Boolean(movie.writers && movie.writers.length > 0);
  const formattedCinematographers = Array.isArray(movie.cinematographer)
    ? movie.cinematographer.filter((c) => c && c.trim().length > 0)
    : [];
  const hasCinematographer = formattedCinematographers.length > 0;
  const isMultipleCinematographers = formattedCinematographers.length > 1;
  const formattedProductionCompanies = Array.isArray(movie.productionCompany)
    ? movie.productionCompany.filter((pc) => pc && pc.trim().length > 0)
    : [];
  const hasProductionCompany = formattedProductionCompanies.length > 0;
  const isMultipleProdCompanies = formattedProductionCompanies.length > 1;
  const hasCast = Boolean(movie.cast && movie.cast.length > 0);
  const hasImdbRating = typeof movie.imdbRating === 'number' && movie.imdbRating > 0;
  const hasSynopsis = Boolean(movie.synopsis && movie.synopsis.trim().length > 0);
  const hasPersonalNote = Boolean(movie.personalNote && movie.personalNote.trim().length > 0);

  return (
    <>
      {/* Top section: Title, original title, meta chips */}
      <div>
        <h2
          id="movie-detail-title"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF6EE]"
        >
          {movie.title}
        </h2>

        {hasOriginalTitle && (
          <p className="text-sm italic text-[#A89F8F] mt-1 font-serif-vintage">
            Original title: {movie.originalTitle}
          </p>
        )}

        {/* Quick meta row */}
        <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-medium text-[#D5CEBF]">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#141210] border border-[#2D2822] font-mono">
            <Calendar className="w-3.5 h-3.5 text-[#F08C21]" />
            {movie.year}
          </span>

          {hasRuntime && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#141210] border border-[#2D2822] font-mono">
              <Clock className="w-3.5 h-3.5 text-[#6698CC]" />
              {movie.runtime} min
            </span>
          )}

          {hasImdbRating && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#141210] border border-[#2D2822] font-mono">
              <Star className="w-3.5 h-3.5 text-[#F08C21] fill-[#F08C21]" />
              IMDb {movie.imdbRating.toFixed(1)} / 10
            </span>
          )}

          {hasCountries && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#141210] border border-[#2D2822]">
              <Globe className="w-3.5 h-3.5 text-[#B4B534]" />
              {movie.countries.join(', ')}
            </span>
          )}
        </div>

        {/* Genres */}
        {hasGenres && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {movie.genres.map((genre) => (
              <span
                key={genre}
                className="px-3 py-0.5 text-xs rounded-full bg-[#241F1A] text-[#F2D88F] border border-[#3D362D] font-mono"
              >
                {genre}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Poster display with MoviePoster component in Polaroid frame */}
      <div className="w-full flex justify-center py-2">
        <div className="w-48 sm:w-56 p-2 pb-5 bg-[#FAF6EE] rounded-xl shadow-xl rotate-[-1deg] border border-[#EBE3D3]">
          <div className="rounded-lg overflow-hidden border border-[#221D1A]/20 shadow-xs">
            <MoviePoster
              posterUrl={movie.posterUrl}
              movieTitle={movie.title}
              movieId={movie.id}
              year={movie.year}
            />
          </div>
          <div className="text-center mt-2 font-handwriting text-xs text-[#201D1A] font-bold truncate">
            {movie.title} ({movie.year})
          </div>
        </div>
      </div>

      {/* Synopsis (only if present) */}
      {hasSynopsis && (
        <div className="bg-[#141210] p-4 sm:p-5 rounded-2xl border border-[#2D2822]">
          <h4 className="text-xs uppercase tracking-wider text-[#8F8678] font-semibold mb-2 font-mono">
            Synopsis
          </h4>
          <p className="text-sm text-[#D5CEBF] leading-relaxed">
            {movie.synopsis}
          </p>
        </div>
      )}

      {/* "Why she loves it" Personal Note section */}
      {hasPersonalNote && (
        <div className="bg-[#FAF6EE] text-[#201D1A] p-4 sm:p-5 rounded-2xl border border-[#F2D88F] shadow-sm relative">
          <div className="w-12 h-3 bg-[#E36888]/30 rounded-xs -rotate-2 border border-[#E36888]/40 shadow-2xs absolute -top-1.5 left-6" />
          <div className="flex items-center gap-2 text-[#E36888] font-bold text-sm mb-1.5">
            <Quote className="w-4 h-4 text-[#E36888]" />
            <span className="font-handwriting text-base">Why Bvse loves it</span>
            <RibbonBowSticker size={14} color="#E36888" />
          </div>
          <p className="text-sm text-[#2C2722] leading-relaxed font-serif-vintage italic">
            "{movie.personalNote}"
          </p>
        </div>
      )}

      {/* Structured Production & Creative Credits */}
      <div className="border-t border-[#2C2722] pt-4 space-y-3">
        <h4 className="text-xs uppercase tracking-wider text-[#8F8678] font-semibold font-mono">
          Credits & Information
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          {hasDirectors && (
            <div className="flex items-start gap-2.5">
              <User className="w-4 h-4 text-[#F08C21] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-[#8F8678] block font-mono">
                  {movie.directors.length > 1 ? 'Directors' : 'Director'}
                </span>
                <span className="text-[#FAF6EE]">
                  {movie.directors.join(', ')}
                </span>
              </div>
            </div>
          )}

          {hasWriters && (
            <div className="flex items-start gap-2.5">
              <PenTool className="w-4 h-4 text-[#E36888] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-[#8F8678] block font-mono">
                  {movie.writers.length > 1 ? 'Writers' : 'Writer'}
                </span>
                <span className="text-[#FAF6EE]">
                  {movie.writers.join(', ')}
                </span>
              </div>
            </div>
          )}

          {hasCinematographer && (
            <div className="flex items-start gap-2.5">
              <Camera className="w-4 h-4 text-[#6698CC] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-[#8F8678] block font-mono">
                  {isMultipleCinematographers ? 'Cinematographers' : 'Cinematographer'}
                </span>
                <span className="text-[#FAF6EE]">
                  {formattedCinematographers.join(', ')}
                </span>
              </div>
            </div>
          )}

          {hasProductionCompany && (
            <div className="flex items-start gap-2.5">
              <Building2 className="w-4 h-4 text-[#B4B534] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-[#8F8678] block font-mono">
                  {isMultipleProdCompanies ? 'Production Companies' : 'Production Company'}
                </span>
                <span className="text-[#FAF6EE]">
                  {formattedProductionCompanies.join(', ')}
                </span>
              </div>
            </div>
          )}

          {hasCast && (
            <div className="flex items-start gap-2.5 sm:col-span-2">
              <Users className="w-4 h-4 text-[#F2D88F] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-[#8F8678] block font-mono">Cast</span>
                <span className="text-[#FAF6EE]">
                  {movie.cast.join(', ')}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

