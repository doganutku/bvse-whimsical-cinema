import React, { useState, useMemo, useEffect, useRef } from 'react';
import { WatchlistMovie } from '../types/movie';
import { WatchlistCard } from '../components/WatchlistCard';
import {
  Search,
  X,
  Film,
  Eye,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Calendar,
  ArrowUpDown,
  Shuffle,
  ChevronDown,
} from 'lucide-react';
import {
  SparkleDoodle,
  RibbonBowSticker,
  CherriesSticker,
  VintageTicketStamp,
} from '../components/WhimsicalDoodles';

interface WatchlistPageProps {
  movies: WatchlistMovie[];
  onSelectMovie: (movie: WatchlistMovie) => void;
}

export type WatchlistStatusFilter = 'all' | 'matched' | 'unmatched';
export type WatchlistSortOption = 'default' | 'a-z' | 'z-a' | 'newest' | 'oldest' | 'random';

const BATCH_SIZE = 48;

export const WatchlistPage: React.FC<WatchlistPageProps> = ({ movies, onSelectMovie }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<WatchlistStatusFilter>('all');
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [sortOption, setSortOption] = useState<WatchlistSortOption>('default');
  const [randomSeed, setRandomSeed] = useState(0);
  const [displayLimit, setDisplayLimit] = useState(BATCH_SIZE);
  const observerTarget = useRef<HTMLDivElement | null>(null);

  // Dynamic counts derived directly from dataset
  const totalCount = movies.length;
  const matchedCount = useMemo(
    () => movies.filter((m) => m.matchStatus === 'matched').length,
    [movies]
  );
  const unmatchedCount = useMemo(
    () => movies.filter((m) => m.matchStatus === 'unmatched').length,
    [movies]
  );

  // Dynamically extract and sort all available release years from watchlist
  const availableYears = useMemo(() => {
    const yearsSet = new Set<number>();
    movies.forEach((m) => {
      if (typeof m.year === 'number' && !isNaN(m.year)) {
        yearsSet.add(m.year);
      }
    });
    return Array.from(yearsSet).sort((a, b) => b - a);
  }, [movies]);

  // 1. Filter Pipeline: Search, Status, and Year Filter
  const filteredBase = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const selectedYear = yearFilter === 'all' ? null : parseInt(yearFilter, 10);

    return movies.filter((movie) => {
      // Status Filter
      if (statusFilter === 'matched' && movie.matchStatus !== 'matched') {
        return false;
      }
      if (statusFilter === 'unmatched' && movie.matchStatus !== 'unmatched') {
        return false;
      }

      // Year Filter
      if (selectedYear !== null && movie.year !== selectedYear) {
        return false;
      }

      // Search Query Filter (Title and Year)
      if (query) {
        const titleMatch = movie.title.toLowerCase().includes(query);
        const yearMatch = movie.year ? movie.year.toString().includes(query) : false;
        if (!titleMatch && !yearMatch) {
          return false;
        }
      }

      return true;
    });
  }, [movies, searchQuery, statusFilter, yearFilter]);

  // 2. Sorting Pipeline
  const sortedMovies = useMemo(() => {
    if (sortOption === 'default') {
      return filteredBase;
    }

    const list = [...filteredBase];

    switch (sortOption) {
      case 'a-z':
        return list.sort((a, b) =>
          a.title.localeCompare(b.title, undefined, { sensitivity: 'base', numeric: true })
        );
      case 'z-a':
        return list.sort((a, b) =>
          b.title.localeCompare(a.title, undefined, { sensitivity: 'base', numeric: true })
        );
      case 'newest':
        return list.sort((a, b) => {
          const yearA = a.year ?? -Infinity;
          const yearB = b.year ?? -Infinity;
          if (yearB !== yearA) return yearB - yearA;
          return a.title.localeCompare(b.title, undefined, { sensitivity: 'base', numeric: true });
        });
      case 'oldest':
        return list.sort((a, b) => {
          const yearA = a.year ?? Infinity;
          const yearB = b.year ?? Infinity;
          if (yearA !== yearB) return yearA - yearB;
          return a.title.localeCompare(b.title, undefined, { sensitivity: 'base', numeric: true });
        });
      case 'random': {
        const shuffled = [...list];
        let m = shuffled.length;
        let t: WatchlistMovie;
        let i: number;
        // Seeded Mulberry32 PRNG for deterministic, stable random ordering across renders
        let seed = ((randomSeed + 1) * 0x6D2B79F5) >>> 0;
        const seededRandom = () => {
          let s = (seed += 0x6D2B79F5);
          s = Math.imul(s ^ (s >>> 15), s | 1);
          s ^= s + Math.imul(s ^ (s >>> 7), s | 61);
          return ((s ^ (s >>> 14)) >>> 0) / 4294967296;
        };
        while (m) {
          i = Math.floor(seededRandom() * m--);
          t = shuffled[m];
          shuffled[m] = shuffled[i];
          shuffled[i] = t;
        }
        return shuffled;
      }
      default:
        return list;
    }
  }, [filteredBase, sortOption, randomSeed]);

  // Reset display limit when query, filters, or sort changes
  useEffect(() => {
    setDisplayLimit(BATCH_SIZE);
  }, [searchQuery, statusFilter, yearFilter, sortOption]);

  // Progressive rendering intersection observer for smooth infinite scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setDisplayLimit((prev) => Math.min(prev + BATCH_SIZE, sortedMovies.length));
        }
      },
      { threshold: 0.1, rootMargin: '400px' }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [sortedMovies.length]);

  const visibleMovies = useMemo(
    () => sortedMovies.slice(0, displayLimit),
    [sortedMovies, displayLimit]
  );

  const hasActiveFilters =
    searchQuery !== '' ||
    statusFilter !== 'all' ||
    yearFilter !== 'all' ||
    sortOption !== 'default';

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setYearFilter('all');
    setSortOption('default');
    setDisplayLimit(BATCH_SIZE);
  };

  const getSortLabel = (opt: WatchlistSortOption) => {
    switch (opt) {
      case 'a-z':
        return 'A–Z';
      case 'z-a':
        return 'Z–A';
      case 'newest':
        return 'Newest';
      case 'oldest':
        return 'Oldest';
      case 'random':
        return 'Random';
      default:
        return 'Default';
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Page Header */}
      <div className="relative overflow-hidden bg-[#1A1714] border border-[#2D2822] rounded-3xl p-6 sm:p-8 shadow-md">
        {/* Whimsical ambient glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F08C21]/5 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#241F1A] text-[#F2D88F] text-xs font-mono font-medium border border-[#383127] shadow-2xs">
              <Eye className="w-3.5 h-3.5 text-[#F08C21]" />
              <span>Letterboxd Archive</span>
              <SparkleDoodle size={10} color="#E36888" />
            </div>

            <h1
              id="watchlist-page-title"
              className="font-display text-3xl sm:text-4xl text-[#FAF6EE] tracking-tight"
            >
              Bvse's Watchlist
            </h1>

            <p
              id="watchlist-page-subtitle"
              className="text-sm sm:text-base text-[#C9C2B5] font-serif-vintage italic"
            >
              Films waiting for their turn.
            </p>
          </div>

          {/* Dynamic Total Badge */}
          <div className="self-start md:self-center flex items-center gap-3">
            <div className="px-4 py-3 rounded-2xl bg-[#141210] border border-[#2D2822] flex items-center gap-3 shadow-xs">
              <div className="w-9 h-9 rounded-xl bg-[#201D1A] border border-[#3D362D] flex items-center justify-center text-[#F08C21]">
                <Film className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[11px] uppercase tracking-wider text-[#7D7467] font-mono font-medium">
                  Catalog Total
                </span>
                <span className="text-sm sm:text-base font-semibold text-[#FAF6EE] font-mono">
                  {totalCount.toLocaleString()} films
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Discovery Controls Bar */}
      <div className="bg-[#1A1714] border border-[#2D2822] rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-xs">
        {/* Row 1: Search and Status Filters */}
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Dynamic Search Input */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#7D7467]">
              <Search className="w-4 h-4" />
            </div>
            <input
              id="watchlist-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search watchlist by title or year..."
              className="w-full pl-10 pr-10 py-2.5 bg-[#141210] border border-[#2D2822] rounded-xl text-sm text-[#FAF6EE] placeholder-[#7D7467] focus:outline-none focus:border-[#F08C21] focus:ring-1 focus:ring-[#F08C21]/50 transition-colors"
            />
            {searchQuery && (
              <button
                id="clear-watchlist-search-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search input"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#7D7467] hover:text-[#FAF6EE] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Status Filter Tabs */}
          <div
            id="watchlist-status-filters"
            className="inline-flex items-center p-1 bg-[#141210] border border-[#2D2822] rounded-xl shrink-0 self-start md:self-auto overflow-x-auto max-w-full"
          >
            <button
              id="filter-all-btn"
              onClick={() => setStatusFilter('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-[#241F1A] text-[#F2D88F] border border-[#3D362D] shadow-xs'
                  : 'text-[#A89F8F] hover:text-[#FAF6EE]'
              }`}
            >
              <span>All</span>
              <span className="font-mono text-[11px] opacity-80">· {totalCount.toLocaleString()}</span>
            </button>

            <button
              id="filter-matched-btn"
              onClick={() => setStatusFilter('matched')}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                statusFilter === 'matched'
                  ? 'bg-[#241F1A] text-[#F2D88F] border border-[#3D362D] shadow-xs'
                  : 'text-[#A89F8F] hover:text-[#FAF6EE]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#B4B534]" />
              <span>Matched</span>
              <span className="font-mono text-[11px] opacity-80">· {matchedCount.toLocaleString()}</span>
            </button>

            <button
              id="filter-unmatched-btn"
              onClick={() => setStatusFilter('unmatched')}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                statusFilter === 'unmatched'
                  ? 'bg-[#241F1A] text-[#6698CC] border border-[#24303D] shadow-xs'
                  : 'text-[#A89F8F] hover:text-[#FAF6EE]'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#6698CC]" />
              <span>Unmatched</span>
              <span className="font-mono text-[11px] opacity-80">· {unmatchedCount.toLocaleString()}</span>
            </button>
          </div>
        </div>

        {/* Row 2: Discovery & Sorting Controls */}
        <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#2C2722]">
          {/* Year Filter Selector */}
          <div className="flex items-center gap-2 flex-1 sm:flex-initial min-w-[140px]">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#7D7467]">
                <Calendar className="w-3.5 h-3.5 text-[#F08C21]" />
              </div>
              <select
                id="watchlist-year-filter"
                aria-label="Filter by release year"
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className={`w-full pl-8.5 pr-8 py-2 bg-[#141210] border rounded-xl text-xs font-medium appearance-none cursor-pointer focus:outline-none focus:border-[#F08C21] focus:ring-1 focus:ring-[#F08C21]/50 transition-colors ${
                  yearFilter !== 'all'
                    ? 'border-[#F08C21]/60 text-[#F2D88F] bg-[#221D18]'
                    : 'border-[#2D2822] text-[#D5CEBF] hover:border-[#3D362D]'
                }`}
              >
                <option value="all">All Years ({availableYears.length})</option>
                {availableYears.map((year) => (
                  <option key={year} value={year.toString()}>
                    {year}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-[#7D7467]">
                <ChevronDown className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 flex-1 sm:flex-initial min-w-[155px]">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#7D7467]">
                {sortOption === 'random' ? (
                  <Shuffle className="w-3.5 h-3.5 text-[#E36888]" />
                ) : (
                  <ArrowUpDown className="w-3.5 h-3.5 text-[#F08C21]" />
                )}
              </div>
              <select
                id="watchlist-sort-select"
                aria-label="Sort watchlist"
                value={sortOption}
                onChange={(e) => {
                  const val = e.target.value as WatchlistSortOption;
                  if (val === 'random' && sortOption === 'random') {
                    setRandomSeed((s) => s + 1);
                  }
                  setSortOption(val);
                }}
                className={`w-full pl-8.5 pr-8 py-2 bg-[#141210] border rounded-xl text-xs font-medium appearance-none cursor-pointer focus:outline-none focus:border-[#F08C21] focus:ring-1 focus:ring-[#F08C21]/50 transition-colors ${
                  sortOption !== 'default'
                    ? 'border-[#F08C21]/60 text-[#F2D88F] bg-[#221D18]'
                    : 'border-[#2D2822] text-[#D5CEBF] hover:border-[#3D362D]'
                }`}
              >
                <option value="default">Sort: Default</option>
                <option value="a-z">A–Z (Alphabetical)</option>
                <option value="z-a">Z–A (Reverse)</option>
                <option value="newest">Newest (Release Year)</option>
                <option value="oldest">Oldest (Release Year)</option>
                <option value="random">Random (Shuffle)</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-[#7D7467]">
                <ChevronDown className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* If Random is active, show explicit Re-shuffle button */}
          {sortOption === 'random' && (
            <button
              id="reshuffle-watchlist-btn"
              type="button"
              onClick={() => setRandomSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#241F1A] hover:bg-[#2F2922] text-[#F2D88F] border border-[#3D362D] hover:border-[#F08C21] text-xs font-medium transition-colors cursor-pointer shadow-xs"
              title="Shuffle again"
            >
              <Shuffle className="w-3.5 h-3.5 text-[#E36888]" />
              <span>Re-shuffle</span>
            </button>
          )}
        </div>

        {/* Row 3: Active Filters Summary & Reset */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#2C2722] text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#8F8678]">
              <span>Showing:</span>
              <strong className="text-[#FAF6EE] font-semibold font-mono">{sortedMovies.length}</strong>
              <span>of {totalCount.toLocaleString()} films</span>

              {/* Compact Removable Chips */}
              {searchQuery && (
                <span className="px-2.5 py-0.5 rounded-lg bg-[#241F1A] text-[#F2D88F] border border-[#3D362D] inline-flex items-center gap-1.5 font-mono text-[11px]">
                  <span>Query: "{searchQuery}"</span>
                  <button
                    onClick={() => setSearchQuery('')}
                    className="hover:text-[#E36888] text-[#8F8678] cursor-pointer"
                    aria-label="Remove search query"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {statusFilter !== 'all' && (
                <span className="px-2.5 py-0.5 rounded-lg bg-[#241F1A] text-[#F2D88F] border border-[#3D362D] inline-flex items-center gap-1.5 font-mono text-[11px]">
                  <span>Status: {statusFilter === 'matched' ? 'Matched' : 'Unmatched'}</span>
                  <button
                    onClick={() => setStatusFilter('all')}
                    className="hover:text-[#E36888] text-[#8F8678] cursor-pointer"
                    aria-label="Remove status filter"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {yearFilter !== 'all' && (
                <span className="px-2.5 py-0.5 rounded-lg bg-[#241F1A] text-[#F2D88F] border border-[#3D362D] inline-flex items-center gap-1.5 font-mono text-[11px]">
                  <span>Year: {yearFilter}</span>
                  <button
                    onClick={() => setYearFilter('all')}
                    className="hover:text-[#E36888] text-[#8F8678] cursor-pointer"
                    aria-label="Remove year filter"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {sortOption !== 'default' && (
                <span className="px-2.5 py-0.5 rounded-lg bg-[#241F1A] text-[#F2D88F] border border-[#3D362D] inline-flex items-center gap-1.5 font-mono text-[11px]">
                  <span>Sort: {getSortLabel(sortOption)}</span>
                  <button
                    onClick={() => setSortOption('default')}
                    className="hover:text-[#E36888] text-[#8F8678] cursor-pointer"
                    aria-label="Reset sort"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>

            <button
              id="reset-watchlist-filters-btn"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#241F1A] hover:bg-[#2F2922] text-[#D5CEBF] hover:text-[#F08C21] border border-[#3D362D] transition-colors font-medium ml-auto cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#F08C21]" />
              <span>Reset all</span>
            </button>
          </div>
        )}
      </div>

      {/* Movies Grid */}
      {visibleMovies.length > 0 ? (
        <>
          <div
            id="watchlist-grid"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-4.5"
          >
            {visibleMovies.map((movie) => (
              <WatchlistCard
                key={movie.id}
                movie={movie}
                onSelect={onSelectMovie}
              />
            ))}
          </div>

          {/* Progressive Rendering Sentinel & Status */}
          <div ref={observerTarget} className="py-8 flex flex-col items-center justify-center gap-3 text-xs text-[#7D7467] font-mono">
            {displayLimit < sortedMovies.length ? (
              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-2 text-[#C9C2B5]">
                  <SparkleDoodle size={14} color="#F08C21" />
                  <span>
                    Displaying {visibleMovies.length} of {sortedMovies.length} films
                  </span>
                </div>
                <button
                  onClick={() => setDisplayLimit((prev) => Math.min(prev + BATCH_SIZE, sortedMovies.length))}
                  className="px-5 py-2.5 rounded-xl bg-[#1A1714] hover:bg-[#241F1A] text-[#FAF6EE] border border-[#2D2822] hover:border-[#F08C21]/50 transition-colors text-xs font-sans cursor-pointer shadow-xs"
                >
                  Load Next Batch ({Math.min(BATCH_SIZE, sortedMovies.length - visibleMovies.length)} remaining)
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-[#8F8678] font-handwriting text-sm">
                <SparkleDoodle size={12} color="#F2D88F" />
                <span>You have reached the end of the archive ({sortedMovies.length} films)</span>
                <SparkleDoodle size={12} color="#F2D88F" />
              </div>
            )}
          </div>
        </>
      ) : (
        /* Empty Results State */
        <div
          id="no-watchlist-results"
          className="bg-[#1A1714] border border-[#2D2822] rounded-3xl p-12 text-center max-w-md mx-auto my-8 space-y-4 shadow-sm"
        >
          <div className="w-12 h-12 rounded-full bg-[#221E1A] border border-[#3D362D] flex items-center justify-center mx-auto text-[#F08C21]">
            <Film className="w-6 h-6" />
          </div>
          <h3 className="font-display text-xl text-[#FAF6EE]">
            No films found in watchlist
          </h3>
          <p className="text-sm text-[#A89F8F]">
            No films in Bvse's watchlist matched your search term or filter criteria.
          </p>
          <button
            id="empty-watchlist-reset-btn"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#28231E] hover:bg-[#322C26] text-[#F2D88F] text-sm font-medium border border-[#3D362D] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#F08C21]" />
            <span>Reset Search & Filters</span>
          </button>
        </div>
      )}
    </div>
  );
};
