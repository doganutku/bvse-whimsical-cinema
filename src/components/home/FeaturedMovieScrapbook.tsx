import React, { useState } from 'react';
import { Movie } from '../../types/movie';
import { MoviePoster } from '../MoviePoster';
import {
  SparkleDoodle,
  RibbonBowSticker,
  DaisyFlowerSticker,
  VintageWashiTape,
  VintageTicketStamp,
  VintageKittenBadge,
  HandDrawnStarDoodle,
} from '../WhimsicalDoodles';
import { Star, Calendar, Globe, Film, ArrowRight, Quote, Sparkles } from 'lucide-react';

interface FeaturedMovieScrapbookProps {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
}

export const FeaturedMovieScrapbook: React.FC<FeaturedMovieScrapbookProps> = ({
  movies,
  onSelectMovie,
}) => {
  // Deterministic featured movie: Movie 1 ("When the Cat Comes") with options for quick switcher
  const [featuredIndex, setFeaturedIndex] = useState(0);

  // Pick top spotlight candidates from the 20 favorites
  const spotlightMovies = movies.slice(0, 4);
  const featured = movies[featuredIndex] || movies[0];

  if (!featured) return null;

  // Personal notes crafted for the scrapbook context if not present in the record
  const curatorNotesMap: Record<string, string> = {
    '1': "A magical Czechoslovak fable where a cat's glasses reveal the hidden colors of human nature. Whimsical, poetic, and utterly unforgettable.",
    '2': "A labyrinthine Parisian dream of secret candies, recurring haunted houses, and friendship that bends reality itself.",
    '3': "Pure circus-carnival pulp bliss. The Chiodo brothers turned cotton candy and shadow puppets into an unmatched midnight spectacle.",
    '4': "An otherworldly sanctuary where time uncoils like parchment. Has creates an indelible painting of memory and lost youth.",
    '6': "A riot of collage animation, flying severed heads, and laughing pianos. Obayashi made a haunted house movie like no other in existence.",
    '18': "An anarchic feminist masterpiece of cutouts, opulent feasts, and joyous destruction. Pure cinematic freedom in every kaleidoscopic frame.",
  };

  const personalNote =
    featured.personalNote ||
    curatorNotesMap[featured.id] ||
    `An essential cornerstone of Bvse's private cinema archive, cherished for its unforgettable atmosphere, visual wit, and distinct singular voice.`;

  return (
    <div className="relative bg-[#1A1714] border border-[#2D2822] rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-xl overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#F08C21]/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#E36888]/6 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 sm:mb-8 border-b border-[#2C2722] pb-4 sm:pb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#28231E] border border-[#F2D88F]/40 flex items-center justify-center text-[#F08C21] shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-lg sm:text-2xl text-[#FAF6EE]">
                Curator's Spotlight Film
              </h2>
              <VintageTicketStamp text="FEATURED GEM" />
            </div>
            <p className="text-xs text-[#A89F8F] font-serif-vintage italic">
              A centerpiece selection from the 20 curated favorites
            </p>
          </div>
        </div>

        {/* Quick Spotlight Switcher */}
        <div className="flex items-center gap-1.5 bg-[#141210] p-1 rounded-2xl border border-[#2D2822] self-start sm:self-auto overflow-x-auto max-w-full">
          {spotlightMovies.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => setFeaturedIndex(idx)}
              className={`px-3 py-1.5 sm:py-1 rounded-xl text-xs font-mono transition-all cursor-pointer min-h-[36px] sm:min-h-[auto] flex items-center justify-center ${
                featuredIndex === idx
                  ? 'bg-[#F08C21] text-[#141210] font-bold shadow-xs'
                  : 'text-[#8F8678] hover:text-[#FAF6EE] hover:bg-[#201D1A]'
              }`}
              title={`Switch spotlight to ${m.title}`}
            >
              #{m.id}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Polaroid Poster + Detailed Editorial Story */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
        {/* Left: Polaroid Frame for Featured Movie */}
        <div className="lg:col-span-5 flex justify-center relative w-full">
          {/* Subtle kitten badge peeking at bottom corner of Polaroid */}
          <div className="absolute -bottom-3 -right-2 z-20 hidden sm:block rotate-12 hover:rotate-6 transition-transform select-none pointer-events-none">
            <VintageKittenBadge size={34} />
          </div>

          <div
            onClick={() => onSelectMovie(featured)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectMovie(featured);
              }
            }}
            className="group relative bg-[#FAF6EE] p-3 sm:p-3.5 pb-5 sm:pb-6 rounded-2xl shadow-2xl border border-[#E8DFC8] rotate-[-1deg] sm:rotate-[-1.5deg] hover:rotate-0 hover:scale-[1.02] transition-all duration-300 cursor-pointer max-w-[260px] xs:max-w-[280px] sm:max-w-[320px] w-full mx-auto"
          >
            {/* Top Washi Tape */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20">
              <VintageWashiTape color="#F2D88F" />
            </div>

            {/* Poster Inner container */}
            <div className="aspect-[2/3] w-full rounded-xl overflow-hidden bg-[#141210] border border-[#201D1A]/20 relative shadow-inner">
              <MoviePoster
                posterUrl={featured.posterUrl}
                movieTitle={featured.title}
                movieId={featured.id}
                year={featured.year}
                imgClassName="group-hover:scale-105 transition-transform duration-500"
              />

              <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#161412]/90 backdrop-blur-xs border border-[#F2D88F]/40 text-[#F2D88F] text-xs font-mono font-bold shadow-md">
                ★ {featured.imdbRating?.toFixed(1) || '7.2'}
              </div>
            </div>

            {/* Polaroid handwritten caption */}
            <div className="mt-3 text-center px-1">
              <div className="font-handwriting text-base sm:text-xl font-bold text-[#201D1A] truncate">
                {featured.title}
              </div>
              <div className="text-[11px] sm:text-xs font-mono text-[#7A6F5D] flex items-center justify-center gap-1.5 sm:gap-2 mt-0.5">
                <span>{featured.year}</span>
                <span>•</span>
                <span>{featured.countries?.[0] || 'Film Archive'}</span>
                <span>•</span>
                <span className="text-[#E36888] font-bold">Curated #{featured.id}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editorial & "Why She Loves It" Moment */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2">
              <span className="px-2.5 sm:px-3 py-0.5 rounded-full text-[11px] sm:text-xs font-mono font-medium bg-[#241F1A] text-[#F2D88F] border border-[#3D362D]">
                Favorite Film #{featured.id}
              </span>
              {featured.genres?.map((g) => (
                <span
                  key={g}
                  className="px-2 sm:px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-mono bg-[#1C1815] text-[#C9C2B5] border border-[#2D2822]"
                >
                  {g}
                </span>
              ))}
            </div>

            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#FAF6EE] leading-tight">
              {featured.title}
            </h3>

            {featured.originalTitle && (
              <p className="text-xs sm:text-sm italic text-[#A89F8F] font-serif-vintage mt-1">
                Original title: {featured.originalTitle}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-[#D5CEBF] font-mono mt-2.5 sm:mt-3">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#F08C21]" />
                {featured.year}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-[#B4B534]" />
                {featured.countries?.join(', ')}
              </span>
              <span>•</span>
              <span>Dir. {featured.directors?.join(', ')}</span>
            </div>

            <p className="text-xs sm:text-sm text-[#B8B0A2] leading-relaxed mt-2.5 sm:mt-3.5 line-clamp-3">
              {featured.synopsis}
            </p>
          </div>

          {/* "Why She Loves It" Moment Card */}
          <div className="relative bg-[#FAF6EE] text-[#201D1A] p-3.5 sm:p-5 rounded-2xl border border-[#F2D88F] shadow-md">
            <div className="absolute -top-1.5 left-6 pointer-events-none">
              <VintageWashiTape color="#E36888" className="w-14 h-3.5" />
            </div>

            <div className="flex items-center gap-2 text-[#E36888] font-bold text-sm mb-1 sm:mb-1.5">
              <Quote className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E36888]" />
              <span className="font-handwriting text-base sm:text-lg text-[#E36888]">Why Bvse loves it</span>
              <RibbonBowSticker size={16} color="#E36888" />
            </div>

            <p className="text-xs sm:text-sm text-[#2D2822] leading-relaxed font-serif-vintage italic">
              "{personalNote}"
            </p>
          </div>

          {/* Action CTA */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => onSelectMovie(featured)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-xl bg-[#F08C21] hover:bg-[#ff9c38] text-[#161412] font-semibold text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer min-h-[44px]"
            >
              <span>Read Full Film Dossier</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <span className="text-xs text-[#8F8678] font-mono text-center sm:text-left">
              Press to open full cast, crew & archive details
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
