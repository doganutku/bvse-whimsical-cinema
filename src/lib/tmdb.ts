import {
  TMDBConfiguration,
  TMDBMovieDetails,
  TMDBImagesResponse,
  MoviePosterInspectionData,
  PosterAlternative,
} from '../types/tmdb';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const DEFAULT_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';

// In-memory cache for TMDB API requests during dev sessions
const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes

function getCached<T>(key: string): T | null {
  const item = cache.get(key);
  if (item && Date.now() - item.timestamp < CACHE_TTL_MS) {
    return item.data as T;
  }
  return null;
}

function setCache(key: string, data: unknown): void {
  cache.set(key, { data, timestamp: Date.now() });
}

export function isTMDBTokenConfigured(): boolean {
  const token = process.env.TMDB_API_READ_ACCESS_TOKEN;
  return Boolean(token && token.trim().length > 10);
}

function getSafeAuthHeaders(): Record<string, string> {
  const token = process.env.TMDB_API_READ_ACCESS_TOKEN?.trim();
  if (!token) {
    throw new Error('TMDB_API_READ_ACCESS_TOKEN is not configured in server environment.');
  }

  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
  };
}

/**
 * Fetch configuration from TMDB (image base URLs and available sizes).
 */
export async function getTMDBConfig(): Promise<TMDBConfiguration> {
  const cacheKey = 'tmdb_configuration';
  const cached = getCached<TMDBConfiguration>(cacheKey);
  if (cached) return cached;

  if (!isTMDBTokenConfigured()) {
    // Return sensible fallback configuration if token is not available
    return {
      images: {
        base_url: 'http://image.tmdb.org/t/p/',
        secure_base_url: DEFAULT_IMAGE_BASE_URL,
        backdrop_sizes: ['w300', 'w780', 'w1280', 'original'],
        logo_sizes: ['w45', 'w92', 'w154', 'w185', 'w300', 'w500', 'original'],
        poster_sizes: ['w92', 'w154', 'w185', 'w342', 'w500', 'w780', 'original'],
        profile_sizes: ['w45', 'w185', 'h632', 'original'],
        still_sizes: ['w92', 'w185', 'w300', 'original'],
      },
    };
  }

  try {
    const headers = getSafeAuthHeaders();
    const res = await fetch(`${TMDB_BASE_URL}/configuration`, { headers });

    if (!res.ok) {
      throw new Error(`Failed to fetch TMDB configuration (HTTP ${res.status})`);
    }

    const data = (await res.json()) as TMDBConfiguration;
    setCache(cacheKey, data);
    return data;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown network error';
    // Fallback if config request failed
    return {
      images: {
        base_url: 'http://image.tmdb.org/t/p/',
        secure_base_url: DEFAULT_IMAGE_BASE_URL,
        backdrop_sizes: ['w300', 'w780', 'w1280', 'original'],
        logo_sizes: ['w45', 'w92', 'w154', 'w185', 'w300', 'w500', 'original'],
        poster_sizes: ['w92', 'w154', 'w185', 'w342', 'w500', 'w780', 'original'],
        profile_sizes: ['w45', 'w185', 'h632', 'original'],
        still_sizes: ['w92', 'w185', 'w300', 'original'],
      },
    };
  }
}

/**
 * Fetch movie details alone by TMDB ID.
 */
export async function getMovieDetails(tmdbId: number): Promise<TMDBMovieDetails> {
  const cacheKey = `movie_${tmdbId}`;
  const cached = getCached<TMDBMovieDetails>(cacheKey);
  if (cached) return cached;

  const headers = getSafeAuthHeaders();
  const res = await fetch(`${TMDB_BASE_URL}/movie/${tmdbId}?language=en-US`, { headers });

  if (res.status === 404) {
    throw new Error(`TMDB movie not found for ID: ${tmdbId}`);
  }
  if (res.status === 429) {
    throw new Error('TMDB rate limit encountered (HTTP 429). Please retry momentarily.');
  }
  if (!res.ok) {
    throw new Error(`TMDB request failed with HTTP ${res.status}`);
  }

  const data = (await res.json()) as TMDBMovieDetails;
  setCache(cacheKey, data);
  return data;
}

/**
 * Fetch movie images by TMDB ID.
 */
export async function getMovieImages(tmdbId: number): Promise<TMDBImagesResponse> {
  const cacheKey = `movie_images_${tmdbId}`;
  const cached = getCached<TMDBImagesResponse>(cacheKey);
  if (cached) return cached;

  const headers = getSafeAuthHeaders();
  const url = `${TMDB_BASE_URL}/movie/${tmdbId}/images?include_image_language=en,fr,null`;
  const res = await fetch(url, { headers });

  if (res.status === 404) {
    throw new Error(`TMDB images not found for ID: ${tmdbId}`);
  }
  if (res.status === 429) {
    throw new Error('TMDB rate limit encountered (HTTP 429). Please retry momentarily.');
  }
  if (!res.ok) {
    throw new Error(`TMDB images request failed with HTTP ${res.status}`);
  }

  const data = (await res.json()) as TMDBImagesResponse;
  setCache(cacheKey, data);
  return data;
}

/**
 * Fetch movie details combined with images using append_to_response.
 */
export async function getMovieWithImages(tmdbId: number): Promise<TMDBMovieDetails> {
  const cacheKey = `movie_with_images_${tmdbId}`;
  const cached = getCached<TMDBMovieDetails>(cacheKey);
  if (cached) return cached;

  const headers = getSafeAuthHeaders();
  const url = `${TMDB_BASE_URL}/movie/${tmdbId}?append_to_response=images&language=en-US&include_image_language=en,fr,null`;
  const res = await fetch(url, { headers });

  if (res.status === 404) {
    throw new Error(`TMDB movie not found for ID: ${tmdbId}`);
  }
  if (res.status === 429) {
    throw new Error('TMDB rate limit encountered (HTTP 429). Please retry momentarily.');
  }
  if (!res.ok) {
    throw new Error(`TMDB request failed with HTTP ${res.status}`);
  }

  const data = (await res.json()) as TMDBMovieDetails;
  setCache(cacheKey, data);
  return data;
}

/**
 * Construct poster alternatives with formatted metrics and URLs based on TMDB config.
 */
export function formatPosterAlternatives(
  posters: TMDBImagesResponse['posters'] = [],
  config: TMDBConfiguration
): PosterAlternative[] {
  const secureBaseUrl = config.images?.secure_base_url || DEFAULT_IMAGE_BASE_URL;

  return posters.map((p) => {
    const rawAspect = p.height > 0 ? p.width / p.height : p.aspect_ratio || 0.667;
    const isStandard = Math.abs(rawAspect - 0.667) < 0.04; // close to 2:3 ratio

    return {
      filePath: p.file_path,
      previewUrl: `${secureBaseUrl}w500${p.file_path}`,
      fullUrl: `${secureBaseUrl}original${p.file_path}`,
      width: p.width,
      height: p.height,
      aspectRatio: rawAspect,
      aspectRatioFormatted: rawAspect.toFixed(3),
      isStandardRatio: isStandard,
      language: p.iso_639_1 || null,
      voteAverage: p.vote_average || 0,
      voteCount: p.vote_count || 0,
    };
  });
}

/**
 * Helper to process a movie from archive for poster inspection.
 */
export async function inspectMoviePosters(
  movie: { id: string; title: string; year: number; tmdbId?: number },
  config: TMDBConfiguration
): Promise<MoviePosterInspectionData> {
  if (!movie.tmdbId) {
    return {
      movieId: movie.id,
      movieTitle: movie.title,
      year: movie.year,
      tmdbId: 0,
      posterCount: 0,
      posters: [],
      error: 'Missing tmdbId in movie record',
    };
  }

  try {
    const data = await getMovieWithImages(movie.tmdbId);
    const formattedPosters = formatPosterAlternatives(data.images?.posters || [], config);

    return {
      movieId: movie.id,
      movieTitle: movie.title,
      year: movie.year,
      tmdbId: movie.tmdbId,
      tmdbTitle: data.title,
      tmdbOriginalTitle: data.original_title,
      tmdbReleaseDate: data.release_date,
      tmdbOverview: data.overview,
      posterCount: formattedPosters.length,
      posters: formattedPosters,
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown TMDB query failure';
    return {
      movieId: movie.id,
      movieTitle: movie.title,
      year: movie.year,
      tmdbId: movie.tmdbId,
      posterCount: 0,
      posters: [],
      error: errorMsg,
    };
  }
}
