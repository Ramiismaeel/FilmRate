import type { OmdbMovie, OmdbSearchResult } from '@/app/lib/types'
import MovieCard from './MovieCard'
import SkeletonCard from './SkeletonCard'

type Props =
  | { variant: 'featured'; items: OmdbMovie[]; loading: boolean; onSelect: (id: string) => void }
  | { variant: 'search'; items: OmdbSearchResult[]; loading: boolean; onSelect: (id: string) => void }

export default function MovieGrid({ variant, items, loading, onSelect }: Props) {
  if (loading) {
    return (
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (!items.length) return null

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {variant === 'featured'
        ? (items as OmdbMovie[]).map((m) => (
            <MovieCard key={m.imdbID} variant="featured" movie={m} onSelect={onSelect} />
          ))
        : (items as OmdbSearchResult[]).map((m) => (
            <MovieCard key={m.imdbID} variant="search" movie={m} onSelect={onSelect} />
          ))}
    </div>
  )
}