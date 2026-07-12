import Image from 'next/image'
import type { OmdbMovie, OmdbSearchResult } from '@/app/lib/types'
import RatingBadge from './RatingBadge'

type Props =
  | { variant: 'featured'; movie: OmdbMovie; onSelect: (id: string) => void }
  | { variant: 'search'; movie: OmdbSearchResult; onSelect: (id: string) => void }

export default function MovieCard(props: Props) {
  const { movie, variant, onSelect } = props
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'
  const isFull = variant === 'featured'

  return (
    <article onClick={() => onSelect(movie.imdbID)} className="group rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800
                        hover:border-zinc-600 transition-all duration-300 hover:shadow-2xl
                        hover:shadow-black/50 hover:-translate-y-1">
      {/* Poster */}
      <div className="relative aspect-2/3 bg-zinc-800">
        {hasPoster ? (
          <Image
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-zinc-600">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
            </svg>
          </div>
        )}
        <span className="absolute top-2 left-2 bg-black/70 text-white text-xs font-medium px-2 py-0.5 rounded capitalize backdrop-blur-sm">
          {movie.Type}
        </span>
      </div>

      {/* Info */}
      <div className="p-3 space-y-2">
        <div>
          <h2 className="font-semibold text-sm text-white line-clamp-2 leading-snug">
            {movie.Title}
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            {movie.Year}
            {isFull && (movie as OmdbMovie).totalSeasons
              ? ` · ${(movie as OmdbMovie).totalSeasons} seasons`
              : ''}
            {isFull && (movie as OmdbMovie).Runtime !== 'N/A'
              ? ` · ${(movie as OmdbMovie).Runtime}`
              : ''}
          </p>
        </div>

        {isFull && (movie as OmdbMovie).Ratings?.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {(movie as OmdbMovie).Ratings.map((r) => (
              <RatingBadge key={r.Source} source={r.Source} value={r.Value} />
            ))}
          </div>
        )}

        {isFull && (movie as OmdbMovie).Genre !== 'N/A' && (
          <p className="text-xs text-zinc-500 truncate">{(movie as OmdbMovie).Genre}</p>
        )}
      </div>
    </article>
  )
}