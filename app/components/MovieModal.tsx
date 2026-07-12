'use client'

import { useEffect, useState, useCallback } from 'react'
import Image from 'next/image'
import type { OmdbMovie } from '@/app/lib/types'
import RatingBadge from './RatingBadge'

interface Props {
  imdbID: string
  onClose: () => void
}

export default function MovieModal({ imdbID, onClose }: Props) {
  const [movie, setMovie] = useState<OmdbMovie | null>(null)
  const [error, setError] = useState<string | null>(null)

useEffect(() => {
  const controller = new AbortController()

  fetch(`/api/movie/${imdbID}`, { signal: controller.signal })
    .then(async (res) => {
      // ✅ تحقق من الـ content-type قبل الـ parse
      const contentType = res.headers.get('content-type') ?? ''
      if (!contentType.includes('application/json')) {
        throw new Error(`API returned ${res.status} (${contentType.split(';')[0] || 'unknown'}) — check route path`)
      }

      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? `Failed with ${res.status}`)
      setMovie(data)
    })
    .catch((err) => {
      if (err.name !== 'AbortError') setError(err.message)
    })

  return () => controller.abort()
}, [imdbID])

  const handleKey = useCallback(
    (e: KeyboardEvent) => e.key === 'Escape' && onClose(),
    [onClose]
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [handleKey])

  const hasPoster = movie?.Poster && movie.Poster !== 'N/A'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4
                 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}                        // ← إغلاق بالضغط على الخلفية
      role="dialog"
      aria-modal="true"
      aria-label={movie?.Title ?? 'Movie details'}
    >
      <div
        className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto
                   rounded-2xl bg-zinc-900 border border-zinc-700 shadow-2xl"
        onClick={(e) => e.stopPropagation()}   // ← لا تُغلق عند الضغط داخل الـ modal
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center
                     rounded-full bg-black/60 text-zinc-300 hover:text-white
                     hover:bg-black/80 transition-colors"
        >
          ✕
        </button>

        {/* Error */}
        {error && (
          <div className="p-8 text-center text-red-400">{error}</div>
        )}

        {/* Loading skeleton */}
        {!movie && !error && (
          <div className="animate-pulse">
            <div className="h-56 bg-zinc-800" />
            <div className="p-5 space-y-3">
              <div className="h-5 bg-zinc-800 rounded w-2/3" />
              <div className="h-3 bg-zinc-800 rounded w-1/3" />
              <div className="flex gap-2">
                <div className="h-6 w-20 bg-zinc-800 rounded" />
                <div className="h-6 w-16 bg-zinc-800 rounded" />
              </div>
              <div className="h-16 bg-zinc-800 rounded" />
            </div>
          </div>
        )}

        {movie && (
          <>
            {/* Poster header */}
            <div className="relative h-56 bg-zinc-800">
              {hasPoster && (
                <Image
                  src={movie.Poster}
                  alt={`${movie.Title} poster`}
                  fill
                  className="object-cover object-top"
                  sizes="512px"
                  priority
                />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
              <div className="absolute bottom-3 left-5 right-5">
                <h2 className="text-2xl font-bold text-white">{movie.Title}</h2>
                <p className="text-sm text-zinc-300">
                  {movie.Year} · {movie.Rated} · {movie.Runtime}
                  {movie.totalSeasons ? ` · ${movie.totalSeasons} seasons` : ''}
                </p>
              </div>
            </div>

            <div className="p-5 space-y-4">

              <div>
                <h3 className="text-xs uppercase tracking-wide text-zinc-500 mb-2">
                  Ratings
                </h3>
                {movie.Ratings.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {movie.Ratings.map((r) => (
                      <RatingBadge key={r.Source} source={r.Source} value={r.Value} />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-zinc-500">No ratings available</p>
                )}
                {movie.imdbVotes !== 'N/A' && (
                  <p className="text-xs text-zinc-500 mt-2">
                    {movie.imdbVotes} votes on IMDb
                  </p>
                )}
              </div>

              {/* Plot */}
              {movie.Plot !== 'N/A' && (
                <p className="text-sm text-zinc-300 leading-relaxed">{movie.Plot}</p>
              )}

              {/* Meta info */}
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
                {movie.Genre !== 'N/A' && (
                  <>
                    <dt className="text-zinc-500">Genre</dt>
                    <dd className="text-zinc-300">{movie.Genre}</dd>
                  </>
                )}
                {movie.Director !== 'N/A' && (
                  <>
                    <dt className="text-zinc-500">Director</dt>
                    <dd className="text-zinc-300">{movie.Director}</dd>
                  </>
                )}
                {movie.Actors !== 'N/A' && (
                  <>
                    <dt className="text-zinc-500">Cast</dt>
                    <dd className="text-zinc-300">{movie.Actors}</dd>
                  </>
                )}
              </dl>

              {/* IMDb link */}<a
              
                href={`https://www.imdb.com/title/${movie.imdbID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium
                           text-amber-400 hover:text-amber-300 transition-colors"
              >
                View on IMDb ↗
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}