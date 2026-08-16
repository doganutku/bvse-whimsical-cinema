import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { movies } from './src/data/movies';
import {
  isTMDBTokenConfigured,
  getTMDBConfig,
  getMovieWithImages,
  inspectMoviePosters,
} from './src/lib/tmdb';
import { PosterInspectionBatchResponse, MoviePosterInspectionData } from './src/types/tmdb';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // ==========================================
  // SERVER-SIDE TMDB API ROUTES (DEV/DATA-UTILITY ONLY)
  // The TMDB API Read Access Token is NEVER exposed to the client
  // ==========================================

  // Check TMDB token configuration status
  app.get('/api/tmdb/status', (req, res) => {
    const configured = isTMDBTokenConfigured();
    res.json({
      configured,
      message: configured
        ? 'TMDB_API_READ_ACCESS_TOKEN is configured.'
        : 'TMDB_API_READ_ACCESS_TOKEN is missing or not set.',
    });
  });

  // Get TMDB image configuration (base URLs and sizes)
  app.get('/api/tmdb/configuration', async (req, res) => {
    try {
      const config = await getTMDBConfig();
      res.json(config);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch TMDB configuration';
      res.status(500).json({ error: msg });
    }
  });

  // Get single movie details + poster alternatives by tmdbId
  app.get('/api/tmdb/movie/:tmdbId', async (req, res) => {
    const tmdbId = parseInt(req.params.tmdbId, 10);
    if (isNaN(tmdbId) || tmdbId <= 0) {
      res.status(400).json({ error: 'Invalid TMDB ID provided' });
      return;
    }

    try {
      const config = await getTMDBConfig();
      const movieRecord = movies.find((m) => m.tmdbId === tmdbId);
      const inspection = await inspectMoviePosters(
        movieRecord || { id: '?', title: 'Unknown', year: 0, tmdbId },
        config
      );
      res.json(inspection);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to query TMDB movie details';
      res.status(500).json({ error: msg });
    }
  });

  // Batch inspect all 20 movies in the dataset
  app.get('/api/tmdb/inspection', async (req, res) => {
    const hasToken = isTMDBTokenConfigured();
    if (!hasToken) {
      const results: MoviePosterInspectionData[] = movies.map((m) => ({
        movieId: m.id,
        movieTitle: m.title,
        year: m.year,
        tmdbId: m.tmdbId || 0,
        posterCount: 0,
        posters: [],
        error: 'TMDB_API_READ_ACCESS_TOKEN is not configured in server environment.',
      }));

      const response: PosterInspectionBatchResponse = {
        status: 'error',
        hasToken: false,
        total: movies.length,
        successful: 0,
        failed: movies.length,
        results,
        message:
          'TMDB Read Access Token is missing. Set TMDB_API_READ_ACCESS_TOKEN in your environment.',
      };
      res.json(response);
      return;
    }

    try {
      const config = await getTMDBConfig();
      const results: MoviePosterInspectionData[] = [];
      let successCount = 0;
      let failCount = 0;

      // Process movies in controlled sequential batches of 3 to avoid TMDB rate limits (HTTP 429)
      const CONCURRENCY = 3;
      for (let i = 0; i < movies.length; i += CONCURRENCY) {
        const slice = movies.slice(i, i + CONCURRENCY);
        const batchResults = await Promise.all(
          slice.map((m) => inspectMoviePosters(m, config))
        );

        for (const res of batchResults) {
          results.push(res);
          if (res.error) {
            failCount++;
          } else {
            successCount++;
          }
        }

        // Small pause between batches if more remain
        if (i + CONCURRENCY < movies.length) {
          await new Promise((resolve) => setTimeout(resolve, 80));
        }
      }

      const response: PosterInspectionBatchResponse = {
        status: failCount === 0 ? 'ok' : failCount === movies.length ? 'error' : 'partial',
        hasToken: true,
        total: movies.length,
        successful: successCount,
        failed: failCount,
        results,
      };

      res.json(response);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Server-side TMDB batch inspection failed';
      res.status(500).json({ error: msg });
    }
  });

  // ==========================================
  // VITE & STATIC FILE MIDDLEWARE
  // ==========================================
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
