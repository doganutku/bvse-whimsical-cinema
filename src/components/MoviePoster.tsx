import React, { useState } from 'react';
import { Film } from 'lucide-react';

interface MoviePosterProps {
  posterUrl?: string;
  movieTitle: string;
  movieId?: string;
  year?: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export const MoviePoster: React.FC<MoviePosterProps> = ({
  posterUrl,
  movieTitle,
  movieId,
  className = '',
  imgClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const hasValidUrl = Boolean(posterUrl && posterUrl.trim().length > 0 && !hasError);

  // Dynamic alt text: "Poster for [Movie Title]"
  const altText = `Poster for ${movieTitle}`;

  return (
    <div
      className={`relative aspect-2/3 w-full bg-neutral-950 flex flex-col items-center justify-center overflow-hidden ${className}`}
    >
      {hasValidUrl ? (
        <>
          <img
            src={posterUrl}
            alt={altText}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            } ${imgClassName}`}
          />
          {/* Subtle loading skeleton before image loads */}
          {!isLoaded && !hasError && (
            <div className="absolute inset-0 bg-neutral-900 animate-pulse flex items-center justify-center">
              <Film className="w-8 h-8 text-neutral-700 animate-pulse" />
            </div>
          )}
        </>
      ) : (
        /* Clean Fallback: "Poster coming soon" / "Archived Film" */
        <div className="w-full h-full p-5 flex flex-col items-center justify-between text-center bg-linear-to-b from-neutral-900 to-neutral-950 select-none">
          {/* Top ID tag if available */}
          <div className="w-full flex justify-between items-center text-xs text-neutral-500 font-mono">
            {movieId ? <span>#{movieId}</span> : <span></span>}
            <span className="text-[10px] tracking-wider uppercase text-neutral-500">Archive</span>
          </div>

          {/* Middle Placeholder Artwork & Label */}
          <div className="my-auto flex flex-col items-center justify-center gap-2.5">
            <div className="w-12 h-12 rounded-full bg-neutral-800 border border-neutral-700/80 flex items-center justify-center text-neutral-400">
              <Film className="w-6 h-6 stroke-[1.5]" />
            </div>
            <span className="text-xs uppercase tracking-wider text-neutral-400 font-medium">
              Poster coming soon
            </span>
          </div>

          {/* Bottom Title Snippet */}
          <p className="text-xs text-neutral-400 font-medium line-clamp-1 max-w-[90%]">
            {movieTitle}
          </p>
        </div>
      )}
    </div>
  );
};
