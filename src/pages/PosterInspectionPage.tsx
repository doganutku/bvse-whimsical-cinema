import React, { useState, useEffect } from 'react';
import {
  PosterInspectionBatchResponse,
  MoviePosterInspectionData,
  PosterAlternative,
} from '../types/tmdb';
import {
  Film,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Image as ImageIcon,
  ExternalLink,
  Copy,
  Check,
  Search,
  Filter,
  ArrowLeft,
  Info,
  Maximize2,
  X,
} from 'lucide-react';

interface PosterInspectionPageProps {
  onBackToApp: () => void;
}

export const PosterInspectionPage: React.FC<PosterInspectionPageProps> = ({ onBackToApp }) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [batchData, setBatchData] = useState<PosterInspectionBatchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedMovieId, setSelectedMovieId] = useState<string | 'all'>('all');
  const [languageFilter, setLanguageFilter] = useState<'all' | 'en' | 'fr' | 'null'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [previewPoster, setPreviewPoster] = useState<PosterAlternative | null>(null);

  const fetchInspectionData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/tmdb/inspection');
      if (!res.ok) {
        throw new Error(`Server returned HTTP ${res.status}`);
      }
      const data: PosterInspectionBatchResponse = await res.json();
      setBatchData(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to connect to TMDB inspection service';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInspectionData();
  }, []);

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedPath(text);
    setTimeout(() => setCopiedPath(null), 2000);
  };

  const results = batchData?.results || [];

  // Filter results based on movie dropdown and search query
  const filteredResults = results.filter((m) => {
    if (selectedMovieId !== 'all' && m.movieId !== selectedMovieId) return false;
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase();
      const matchTitle = m.movieTitle.toLowerCase().includes(q);
      const matchTmdbTitle = m.tmdbTitle?.toLowerCase().includes(q);
      const matchId = m.movieId === q || m.tmdbId.toString() === q;
      if (!matchTitle && !matchTmdbTitle && !matchId) return false;
    }
    return true;
  });

  const totalPostersFound = results.reduce((acc, m) => acc + m.posters.length, 0);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans pb-16">
      {/* Dev Header Banner */}
      <div className="bg-neutral-900/90 border-b border-amber-500/20 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToApp}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white text-xs font-medium border border-neutral-700 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Exit Dev Tool</span>
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 font-mono text-[10px] uppercase tracking-wider font-semibold border border-amber-500/30">
                  Dev Utility
                </span>
                <h1 className="text-base font-semibold text-neutral-100">
                  TMDB Poster Research & Inspection
                </h1>
              </div>
              <p className="text-xs text-neutral-400 mt-0.5">
                Inspect poster alternatives and quality metrics for all 20 archive films
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchInspectionData}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 hover:text-amber-200 text-xs font-medium border border-amber-500/30 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Querying TMDB...' : 'Refresh Posters'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        {/* Token status banner if unconfigured */}
        {batchData && !batchData.hasToken && (
          <div className="mb-6 p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 text-amber-200 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <p className="font-semibold text-amber-300 text-sm">
                TMDB Read Access Token Not Yet Configured
              </p>
              <p className="text-neutral-300">
                To fetch real-time poster alternatives from TMDB, provide your Read Access Token in the environment variable:
                <code className="mx-1 px-1.5 py-0.5 bg-neutral-900 text-amber-300 rounded font-mono text-[11px]">
                  TMDB_API_READ_ACCESS_TOKEN
                </code>
              </p>
              <p className="text-neutral-400 text-[11px]">
                The token is kept securely server-side and is never sent to the client browser.
              </p>
            </div>
          </div>
        )}

        {/* Global Statistics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="p-3.5 rounded-xl bg-neutral-900/70 border border-neutral-800">
            <p className="text-xs text-neutral-400">Total Archive Films</p>
            <p className="text-xl font-bold text-neutral-100 mt-1">20</p>
          </div>
          <div className="p-3.5 rounded-xl bg-neutral-900/70 border border-neutral-800">
            <p className="text-xs text-neutral-400">TMDB Queried Successfully</p>
            <p className="text-xl font-bold text-emerald-400 mt-1">
              {batchData?.successful ?? (loading ? '...' : 0)}
              <span className="text-xs text-neutral-500 font-normal ml-1">/ 20</span>
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-neutral-900/70 border border-neutral-800">
            <p className="text-xs text-neutral-400">Poster Alternatives Found</p>
            <p className="text-xl font-bold text-amber-400 mt-1">
              {totalPostersFound}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-neutral-900/70 border border-neutral-800">
            <p className="text-xs text-neutral-400">Failed Queries</p>
            <p className="text-xl font-bold text-neutral-300 mt-1">
              {batchData?.failed ?? 0}
            </p>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 mb-6 flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search movie title or TMDB ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 placeholder-neutral-500 text-xs focus:outline-none focus:border-amber-500/50"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="flex items-center gap-1.5 text-xs text-neutral-400">
              <Filter className="w-3.5 h-3.5" />
              <span>Movie:</span>
            </div>
            <select
              value={selectedMovieId}
              onChange={(e) => setSelectedMovieId(e.target.value)}
              className="bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-amber-500/50 flex-1 sm:flex-none"
            >
              <option value="all">All 20 Movies</option>
              {results.map((m) => (
                <option key={m.movieId} value={m.movieId}>
                  #{m.movieId}: {m.movieTitle} ({m.posters.length} posters)
                </option>
              ))}
            </select>

            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value as 'all' | 'en' | 'fr' | 'null')}
              className="bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-amber-500/50"
            >
              <option value="all">All Languages</option>
              <option value="en">English (en)</option>
              <option value="fr">French (fr)</option>
              <option value="null">Textless (null)</option>
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading && !batchData && (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-amber-400 animate-spin" />
            <p className="text-sm text-neutral-300 font-medium">
              Connecting to server TMDB service...
            </p>
            <p className="text-xs text-neutral-500 max-w-sm">
              Batch querying TMDB details and image alternatives for all 20 films with rate-limit protection.
            </p>
          </div>
        )}

        {/* General Error Display */}
        {error && (
          <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800/60 text-rose-200 mb-6 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <div className="text-xs">
              <p className="font-semibold text-rose-300">Connection Error</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Movie Results Section */}
        <div className="space-y-8">
          {filteredResults.map((movie) => {
            // Apply language filter to posters
            const filteredPosters = movie.posters.filter((p) => {
              if (languageFilter === 'en') return p.language === 'en';
              if (languageFilter === 'fr') return p.language === 'fr';
              if (languageFilter === 'null') return p.language === null;
              return true;
            });

            return (
              <div
                key={movie.movieId}
                id={`movie-${movie.movieId}`}
                className="bg-neutral-900/80 border border-neutral-800 rounded-xl overflow-hidden shadow-sm"
              >
                {/* Movie Header Bar */}
                <div className="p-4 bg-neutral-900 border-b border-neutral-800/80 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex items-start sm:items-center gap-3">
                    <span className="px-2.5 py-1 rounded-md bg-neutral-800 font-mono text-xs text-amber-400 font-semibold border border-neutral-700 shrink-0">
                      #{movie.movieId}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-semibold text-white">
                          {movie.movieTitle}
                        </h2>
                        <span className="text-xs text-neutral-400 font-mono">
                          ({movie.year})
                        </span>
                      </div>
                      {movie.tmdbTitle && movie.tmdbTitle !== movie.movieTitle && (
                        <p className="text-xs text-neutral-400 mt-0.5">
                          TMDB Title: <span className="text-neutral-300">{movie.tmdbTitle}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-md bg-neutral-950 border border-neutral-800 text-neutral-300 font-mono">
                      TMDB ID: <strong className="text-amber-400">{movie.tmdbId}</strong>
                    </span>
                    {movie.tmdbReleaseDate && (
                      <span className="px-2.5 py-1 rounded-md bg-neutral-950 border border-neutral-800 text-neutral-400">
                        Released: {movie.tmdbReleaseDate}
                      </span>
                    )}
                    <span className="px-2.5 py-1 rounded-md bg-neutral-950 border border-neutral-800 text-amber-300 font-medium">
                      {movie.posterCount} Alternatives
                    </span>
                  </div>
                </div>

                {/* Content / Poster Grid */}
                <div className="p-4 sm:p-5">
                  {movie.error ? (
                    <div className="p-3.5 rounded-lg bg-neutral-950 border border-amber-900/50 text-amber-300/90 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{movie.error}</span>
                    </div>
                  ) : filteredPosters.length === 0 ? (
                    <div className="py-8 text-center text-xs text-neutral-500">
                      <ImageIcon className="w-6 h-6 mx-auto mb-2 text-neutral-600" />
                      <p>No posters matching the selected filter ({movie.posterCount} total available).</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                      {filteredPosters.map((poster, idx) => (
                        <div
                          key={poster.filePath}
                          className="group relative flex flex-col bg-neutral-950 border border-neutral-800 rounded-lg overflow-hidden hover:border-amber-500/50 transition-all duration-200 shadow-xs"
                        >
                          {/* Image Container */}
                          <div className="relative aspect-2/3 bg-neutral-900 overflow-hidden flex items-center justify-center">
                            <img
                              src={poster.previewUrl}
                              alt={`Poster alternative ${idx + 1}`}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-200"
                              loading="lazy"
                            />

                            {/* Full preview button overlay */}
                            <button
                              onClick={() => setPreviewPoster(poster)}
                              className="absolute top-2 right-2 p-1.5 rounded-md bg-neutral-950/80 backdrop-blur-sm text-neutral-300 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                              title="Inspect full image"
                            >
                              <Maximize2 className="w-3.5 h-3.5" />
                            </button>

                            {/* Ratio indicator badge */}
                            <div className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-neutral-950/85 backdrop-blur-xs font-mono text-[10px] text-neutral-300 border border-neutral-800">
                              {poster.aspectRatioFormatted}
                              {poster.isStandardRatio && (
                                <span className="text-emerald-400 ml-1">~2:3</span>
                              )}
                            </div>

                            {/* Language badge */}
                            <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-neutral-950/85 backdrop-blur-xs font-mono text-[10px] text-neutral-300 border border-neutral-800 uppercase">
                              {poster.language || 'textless'}
                            </div>
                          </div>

                          {/* Metadata Card Footer */}
                          <div className="p-2.5 flex flex-col gap-1.5 text-[11px] bg-neutral-950 border-t border-neutral-850">
                            <div className="flex items-center justify-between text-neutral-400 font-mono text-[10px]">
                              <span>{poster.width}×{poster.height}</span>
                              {poster.voteCount > 0 && (
                                <span className="text-amber-400">★ {poster.voteAverage.toFixed(1)}</span>
                              )}
                            </div>

                            {/* File Path + Copy button */}
                            <div className="flex items-center justify-between gap-1 p-1 bg-neutral-900 rounded border border-neutral-800 text-[10px] text-neutral-400 font-mono">
                              <span className="truncate" title={poster.filePath}>
                                {poster.filePath}
                              </span>
                              <button
                                onClick={() => handleCopy(poster.filePath)}
                                className="p-1 hover:text-amber-300 transition-colors shrink-0"
                                title="Copy TMDB poster_path"
                              >
                                {copiedPath === poster.filePath ? (
                                  <Check className="w-3 h-3 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>
                            </div>

                            {/* TMDB Image URL direct link */}
                            <a
                              href={poster.fullUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1 py-1 rounded bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 text-[10px] transition-colors"
                            >
                              <span>Original URL</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Modal Image Preview */}
      {previewPoster && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-sm">
          <div className="relative max-w-2xl w-full max-h-[90vh] bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
            <div className="p-3.5 border-b border-neutral-800 flex items-center justify-between">
              <div className="text-xs space-y-0.5">
                <p className="font-mono text-neutral-300 truncate max-w-md">
                  {previewPoster.filePath}
                </p>
                <p className="text-neutral-500 font-mono text-[10px]">
                  Resolution: {previewPoster.width} × {previewPoster.height} (Aspect: {previewPoster.aspectRatioFormatted})
                </p>
              </div>
              <button
                onClick={() => setPreviewPoster(null)}
                className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-neutral-950">
              <img
                src={previewPoster.fullUrl}
                alt="Full size preview"
                className="max-h-[70vh] object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
