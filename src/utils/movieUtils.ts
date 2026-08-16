import { Movie, FilterState } from '../types/movie';

export interface MovieStats {
  totalFilms: number;
  uniqueDirectors: number;
  uniqueCountries: number;
  uniqueGenres: number;
}

export function calculateMovieStats(movieList: Movie[]): MovieStats {
  const uniqueDirectors = new Set(
    movieList
      .flatMap((movie) => movie.directors || [])
      .map((d) => (typeof d === 'string' ? d.trim() : ''))
      .filter((d) => d.length > 0)
  ).size;

  const uniqueCountries = new Set(
    movieList
      .flatMap((movie) => movie.countries || [])
      .map((c) => (typeof c === 'string' ? c.trim() : ''))
      .filter((c) => c.length > 0)
  ).size;

  const uniqueGenres = new Set(
    movieList
      .flatMap((movie) => movie.genres || [])
      .map((g) => (typeof g === 'string' ? g.trim() : ''))
      .filter((g) => g.length > 0)
  ).size;

  return {
    totalFilms: movieList.length,
    uniqueDirectors,
    uniqueCountries,
    uniqueGenres,
  };
}

export function getDecadeFromYear(year: number): string {
  const decadeStart = Math.floor(year / 10) * 10;
  return `${decadeStart}s`;
}

export function getAvailableFilterOptions(movieList: Movie[]) {
  const genres = Array.from(
    new Set(
      movieList
        .flatMap((movie) => movie.genres || [])
        .map((g) => (typeof g === 'string' ? g.trim() : ''))
        .filter((g) => g.length > 0)
    )
  ).sort((a, b) => a.localeCompare(b));

  const directors = Array.from(
    new Set(
      movieList
        .flatMap((movie) => movie.directors || [])
        .map((d) => (typeof d === 'string' ? d.trim() : ''))
        .filter((d) => d.length > 0)
    )
  ).sort((a, b) => a.localeCompare(b));

  const countries = Array.from(
    new Set(
      movieList
        .flatMap((movie) => movie.countries || [])
        .map((c) => (typeof c === 'string' ? c.trim() : ''))
        .filter((c) => c.length > 0)
    )
  ).sort((a, b) => a.localeCompare(b));

  const decades = Array.from(
    new Set(
      movieList
        .map((movie) => (movie.year ? getDecadeFromYear(movie.year) : ''))
        .filter((d) => d.length > 0)
    )
  ).sort((a, b) => {
    const numA = parseInt(a, 10);
    const numB = parseInt(b, 10);
    return numA - numB;
  });

  return {
    genres,
    directors,
    countries,
    decades,
  };
}

export function filterAndSortMovies(
  movieList: Movie[],
  filters: FilterState
): Movie[] {
  const query = filters.searchQuery.trim().toLowerCase();

  const filtered = movieList.filter((movie) => {
    // Search query matches title, originalTitle, director, genre, country, writers, cast
    if (query) {
      const matchTitle = movie.title?.toLowerCase().includes(query) ?? false;
      const matchOriginalTitle = movie.originalTitle
        ? movie.originalTitle.toLowerCase().includes(query)
        : false;
      const matchDirector =
        movie.directors?.some((d) => d.toLowerCase().includes(query)) ?? false;
      const matchGenre =
        movie.genres?.some((g) => g.toLowerCase().includes(query)) ?? false;
      const matchCountry =
        movie.countries?.some((c) => c.toLowerCase().includes(query)) ?? false;
      const matchWriter =
        movie.writers?.some((w) => w.toLowerCase().includes(query)) ?? false;
      const matchCast =
        movie.cast?.some((a) => a.toLowerCase().includes(query)) ?? false;
      const matchCinematographer =
        movie.cinematographer?.some((c) => c.toLowerCase().includes(query)) ?? false;
      const matchProductionCompany =
        movie.productionCompany?.some((pc) => pc.toLowerCase().includes(query)) ?? false;

      if (
        !matchTitle &&
        !matchOriginalTitle &&
        !matchDirector &&
        !matchGenre &&
        !matchCountry &&
        !matchWriter &&
        !matchCast &&
        !matchCinematographer &&
        !matchProductionCompany
      ) {
        return false;
      }
    }

    // Genre filter - checks if any item in genres array matches
    if (filters.genre) {
      const selectedGenre = filters.genre.trim().toLowerCase();
      const hasMatchingGenre =
        movie.genres?.some(
          (g) => g.trim().toLowerCase() === selectedGenre
        ) ?? false;
      if (!hasMatchingGenre) {
        return false;
      }
    }

    // Director filter - checks if any item in directors array matches
    if (filters.director) {
      const selectedDirector = filters.director.trim().toLowerCase();
      const hasMatchingDirector =
        movie.directors?.some(
          (d) => d.trim().toLowerCase() === selectedDirector
        ) ?? false;
      if (!hasMatchingDirector) {
        return false;
      }
    }

    // Country filter - checks if any item in countries array matches
    if (filters.country) {
      const selectedCountry = filters.country.trim().toLowerCase();
      const hasMatchingCountry =
        movie.countries?.some(
          (c) => c.trim().toLowerCase() === selectedCountry
        ) ?? false;
      if (!hasMatchingCountry) {
        return false;
      }
    }

    // Decade filter
    if (filters.decade) {
      const movieDecade = getDecadeFromYear(movie.year);
      if (movieDecade !== filters.decade) {
        return false;
      }
    }

    return true;
  });

  // Sorting
  return filtered.sort((a, b) => {
    switch (filters.sortBy) {
      case 'title-asc':
        return a.title.localeCompare(b.title);
      case 'title-desc':
        return b.title.localeCompare(a.title);
      case 'year-desc':
        return b.year - a.year || a.title.localeCompare(b.title);
      case 'year-asc':
        return a.year - b.year || a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });
}
