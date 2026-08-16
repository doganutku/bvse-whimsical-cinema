export interface Movie {
  id: string;
  title: string;
  originalTitle?: string;
  year: number;
  directors: string[];
  countries: string[];
  runtime?: number;
  genres: string[];
  writers: string[];
  cinematographer?: string[];
  productionCompany?: string[];
  cast: string[];
  imdbRating?: number;
  tmdbId?: number;
  posterUrl?: string;
  posterSource?: 'tmdb';
  posterAttribution?: string;
  synopsis?: string;
  personalNote?: string;
  favorite: boolean;
}

export type SortOption =
  | 'title-asc'
  | 'title-desc'
  | 'year-desc'
  | 'year-asc';

export interface FilterState {
  searchQuery: string;
  genre: string;
  director: string;
  country: string;
  decade: string;
  sortBy: SortOption;
}

export interface WatchlistMovie {
  id: string;
  title: string;
  year: number | null;
  letterboxdPath: string;
  letterboxdUrl: string;
  tmdbId: number | null;
  posterPath: string | null;
  matchStatus: 'matched' | 'unmatched';
}
