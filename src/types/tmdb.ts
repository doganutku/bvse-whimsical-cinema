export interface TMDBImage {
  aspect_ratio: number;
  file_path: string;
  height: number;
  iso_639_1: string | null;
  vote_average: number;
  vote_count: number;
  width: number;
}

export interface TMDBImagesResponse {
  id: number;
  backdrops: TMDBImage[];
  posters: TMDBImage[];
  logos?: TMDBImage[];
}

export interface TMDBMovieDetails {
  id: number;
  title: string;
  original_title: string;
  release_date: string;
  overview: string;
  runtime?: number;
  poster_path: string | null;
  backdrop_path: string | null;
  images?: TMDBImagesResponse;
}

export interface TMDBConfiguration {
  images: {
    base_url: string;
    secure_base_url: string;
    backdrop_sizes: string[];
    logo_sizes: string[];
    poster_sizes: string[];
    profile_sizes: string[];
    still_sizes: string[];
  };
}

export interface PosterAlternative {
  filePath: string;
  previewUrl: string;
  fullUrl: string;
  width: number;
  height: number;
  aspectRatio: number; // width / height
  aspectRatioFormatted: string;
  isStandardRatio: boolean; // close to 2:3 ratio (~0.667)
  language: string | null;
  voteAverage: number;
  voteCount: number;
}

export interface MoviePosterInspectionData {
  movieId: string;
  movieTitle: string;
  year: number;
  tmdbId: number;
  tmdbTitle?: string;
  tmdbOriginalTitle?: string;
  tmdbReleaseDate?: string;
  tmdbOverview?: string;
  posterCount: number;
  posters: PosterAlternative[];
  error?: string;
}

export interface PosterInspectionBatchResponse {
  status: 'ok' | 'partial' | 'error';
  hasToken: boolean;
  total: number;
  successful: number;
  failed: number;
  results: MoviePosterInspectionData[];
  message?: string;
}
