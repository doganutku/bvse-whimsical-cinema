export interface AttributionConfig {
  source: 'tmdb';
  disclaimer: string;
  websiteUrl: string;
}

export const tmdbAttribution: AttributionConfig = {
  source: 'tmdb',
  disclaimer: 'This product uses the TMDB API but is not endorsed or certified by TMDB.',
  websiteUrl: 'https://www.themoviedb.org/',
};
