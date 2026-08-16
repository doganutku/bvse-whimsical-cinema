import React, { useState, useMemo } from 'react';
import { Movie, FilterState, SortOption } from '../types/movie';
import {
  getAvailableFilterOptions,
  filterAndSortMovies,
} from '../utils/movieUtils';
import { MovieCard } from '../components/MovieCard';
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  Film,
  Heart,
} from 'lucide-react';
import {
  SparkleDoodle,
  RibbonBowSticker,
  CherriesSticker,
  VintageTicketStamp,
} from '../components/WhimsicalDoodles';

interface CollectionPageProps {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
}

const initialFilterState: FilterState = {
  searchQuery: '',
  genre: '',
  director: '',
  country: '',
  decade: '',
  sortBy: 'title-asc',
};

export const CollectionPage: React.FC<CollectionPageProps> = ({
  movies,
  onSelectMovie,
}) => {
  const [filters, setFilters] = useState<FilterState>(initialFilterState);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Dynamic filter options generated purely from current dataset
  const filterOptions = useMemo(
    () => getAvailableFilterOptions(movies),
    [movies]
  );

  // Filtered & sorted movies list
  const filteredMovies = useMemo(
    () => filterAndSortMovies(movies, filters),
    [movies, filters]
  );

  const hasActiveFilters = Boolean(
    filters.searchQuery ||
      filters.genre ||
      filters.director ||
      filters.country ||
      filters.decade ||
      filters.sortBy !== 'title-asc'
  );

  const resetFilters = () => {
    setFilters(initialFilterState);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2C2722] pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-handwriting text-[#E36888] text-base">Curated & Treasured</span>
            <RibbonBowSticker size={16} color="#E36888" />
          </div>
          <h1
            id="collection-page-title"
            className="font-display text-3xl sm:text-4xl text-[#FAF6EE] tracking-tight"
          >
            The 20 Favorite Films
          </h1>
          <p className="text-sm text-[#C9C2B5] mt-1 font-serif-vintage italic">
            A hand-picked cinematic archive spanning surrealist wonders, avant-garde visions, and fairy tales.
          </p>
        </div>

        {/* Results Counter Badge */}
        <div className="flex items-center gap-2 self-start sm:self-center">
          <span className="text-xs font-mono px-3.5 py-1.5 rounded-xl bg-[#1A1714] border border-[#2D2822] text-[#D5CEBF] shadow-xs">
            Showing <strong className="text-[#F08C21] font-semibold">{filteredMovies.length}</strong> of{' '}
            {movies.length} films
          </span>
        </div>
      </div>

      {/* Search and Main Controls Bar */}
      <div className="bg-[#1A1714] border border-[#2D2822] rounded-2xl p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#7D7467]">
              <Search className="w-4 h-4" />
            </div>
            <input
              id="movie-search-input"
              type="text"
              value={filters.searchQuery}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))
              }
              placeholder="Search by title, original title, director, genre, or country..."
              className="w-full pl-10 pr-10 py-2.5 bg-[#141210] border border-[#2D2822] rounded-xl text-sm text-[#FAF6EE] placeholder-[#7D7467] focus:outline-none focus:border-[#F08C21] focus:ring-1 focus:ring-[#F08C21]/50 transition-colors"
            />
            {filters.searchQuery && (
              <button
                id="clear-search-btn"
                onClick={() =>
                  setFilters((prev) => ({ ...prev, searchQuery: '' }))
                }
                aria-label="Clear search input"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#7D7467] hover:text-[#FAF6EE] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-select"
              className="text-xs font-medium text-[#A89F8F] whitespace-nowrap hidden sm:block font-mono"
            >
              Sort:
            </label>
            <select
              id="sort-select"
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  sortBy: e.target.value as SortOption,
                }))
              }
              className="w-full sm:w-auto px-3.5 py-2.5 bg-[#141210] border border-[#2D2822] rounded-xl text-sm text-[#FAF6EE] focus:outline-none focus:border-[#F08C21] cursor-pointer"
            >
              <option value="title-asc">Alphabetical (A → Z)</option>
              <option value="title-desc">Alphabetical (Z → A)</option>
              <option value="year-desc">Release Year: Newest First</option>
              <option value="year-asc">Release Year: Oldest First</option>
            </select>

            {/* Mobile filter toggle */}
            <button
              id="mobile-filters-toggle-btn"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="md:hidden px-3.5 py-2.5 bg-[#141210] border border-[#2D2822] rounded-xl text-sm text-[#D5CEBF] flex items-center gap-1.5 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Filters Row */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-3 border-t border-[#2C2722] ${
            showMobileFilters ? 'block' : 'hidden md:grid'
          }`}
        >
          {/* Genre Filter */}
          <div>
            <label
              htmlFor="filter-genre"
              className="block text-xs font-medium text-[#A89F8F] mb-1 font-mono"
            >
              Genre
            </label>
            <select
              id="filter-genre"
              value={filters.genre}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, genre: e.target.value }))
              }
              className="w-full px-3 py-2 bg-[#141210] border border-[#2D2822] rounded-xl text-sm text-[#FAF6EE] focus:outline-none focus:border-[#F08C21] cursor-pointer"
            >
              <option value="">All Genres ({filterOptions.genres.length})</option>
              {filterOptions.genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>

          {/* Director Filter */}
          <div>
            <label
              htmlFor="filter-director"
              className="block text-xs font-medium text-[#A89F8F] mb-1 font-mono"
            >
              Director
            </label>
            <select
              id="filter-director"
              value={filters.director}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, director: e.target.value }))
              }
              className="w-full px-3 py-2 bg-[#141210] border border-[#2D2822] rounded-xl text-sm text-[#FAF6EE] focus:outline-none focus:border-[#F08C21] cursor-pointer"
            >
              <option value="">
                All Directors ({filterOptions.directors.length})
              </option>
              {filterOptions.directors.map((director) => (
                <option key={director} value={director}>
                  {director}
                </option>
              ))}
            </select>
          </div>

          {/* Country Filter */}
          <div>
            <label
              htmlFor="filter-country"
              className="block text-xs font-medium text-[#A89F8F] mb-1 font-mono"
            >
              Country
            </label>
            <select
              id="filter-country"
              value={filters.country}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, country: e.target.value }))
              }
              className="w-full px-3 py-2 bg-[#141210] border border-[#2D2822] rounded-xl text-sm text-[#FAF6EE] focus:outline-none focus:border-[#F08C21] cursor-pointer"
            >
              <option value="">
                All Countries ({filterOptions.countries.length})
              </option>
              {filterOptions.countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>

          {/* Decade Filter */}
          <div>
            <label
              htmlFor="filter-decade"
              className="block text-xs font-medium text-[#A89F8F] mb-1 font-mono"
            >
              Decade
            </label>
            <select
              id="filter-decade"
              value={filters.decade}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, decade: e.target.value }))
              }
              className="w-full px-3 py-2 bg-[#141210] border border-[#2D2822] rounded-xl text-sm text-[#FAF6EE] focus:outline-none focus:border-[#F08C21] cursor-pointer"
            >
              <option value="">
                All Decades ({filterOptions.decades.length})
              </option>
              {filterOptions.decades.map((decade) => (
                <option key={decade} value={decade}>
                  {decade}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filter Chips & Reset */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#2C2722] text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[#8F8678] font-mono text-[11px]">Active:</span>
              {filters.searchQuery && (
                <span className="px-2.5 py-0.5 rounded-lg bg-[#241F1A] text-[#F2D88F] border border-[#3D362D] inline-flex items-center gap-1">
                  Query: "{filters.searchQuery}"
                  <button
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, searchQuery: '' }))
                    }
                    className="hover:text-[#E36888] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.genre && (
                <span className="px-2.5 py-0.5 rounded-lg bg-[#241F1A] text-[#FAF6EE] border border-[#3D362D] inline-flex items-center gap-1">
                  Genre: {filters.genre}
                  <button
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, genre: '' }))
                    }
                    className="hover:text-[#E36888] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.director && (
                <span className="px-2.5 py-0.5 rounded-lg bg-[#241F1A] text-[#FAF6EE] border border-[#3D362D] inline-flex items-center gap-1">
                  Director: {filters.director}
                  <button
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, director: '' }))
                    }
                    className="hover:text-[#E36888] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.country && (
                <span className="px-2.5 py-0.5 rounded-lg bg-[#241F1A] text-[#FAF6EE] border border-[#3D362D] inline-flex items-center gap-1">
                  Country: {filters.country}
                  <button
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, country: '' }))
                    }
                    className="hover:text-[#E36888] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.decade && (
                <span className="px-2.5 py-0.5 rounded-lg bg-[#241F1A] text-[#FAF6EE] border border-[#3D362D] inline-flex items-center gap-1">
                  Decade: {filters.decade}
                  <button
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, decade: '' }))
                    }
                    className="hover:text-[#E36888] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>

            <button
              id="reset-all-filters-btn"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[#F08C21] hover:text-[#F2D88F] transition-colors font-medium ml-auto cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset all</span>
            </button>
          </div>
        )}
      </div>

      {/* Movies Grid */}
      {filteredMovies.length > 0 ? (
        <div
          id="movies-grid"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onClick={onSelectMovie}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div
          id="no-movies-found"
          className="bg-[#1A1714] border border-[#2D2822] rounded-3xl p-12 text-center max-w-md mx-auto my-8 space-y-4 shadow-sm"
        >
          <div className="w-12 h-12 rounded-full bg-[#221E1A] border border-[#3D362D] flex items-center justify-center mx-auto text-[#F08C21]">
            <Film className="w-6 h-6" />
          </div>
          <h3 className="font-display text-xl text-[#FAF6EE]">
            No matching films found
          </h3>
          <p className="text-sm text-[#A89F8F]">
            We couldn't find any films matching your active search and filter criteria in the 20 Favorites archive.
          </p>
          <button
            id="empty-state-reset-btn"
            onClick={resetFilters}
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
