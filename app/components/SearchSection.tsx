'use client'

import { useState, useEffect, useCallback } from 'react'
import type { OmdbMovie, OmdbSearchResult, MediaType } from '@/app/lib/types'
import SearchBar from './SearchBar'
import MovieGrid from './MovieGrid'
import MovieModal from './MovieModal'

interface Props {
  featuredMovies: OmdbMovie[]
}

export default function SearchSection({ featuredMovies }: Props) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState<MediaType | 'all'>('all')
  const [results, setResults] = useState<OmdbSearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [total, setTotal] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const search = useCallback(async (q: string, t: string) => {
    if (!q.trim()) { setResults([]); return }
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams({ q })
      if (t !== 'all') params.set('type', t)
      const res = await fetch(`/api/search?${params}`)
      const data = await res.json()
      if (data.Response === 'True') {
        setResults(data.Search ?? [])
        setTotal(Number(data.totalResults ?? 0))
      } else {
        setResults([])
        setError(data.Error ?? 'No results found')
      }
    } catch {
      setError('Failed to fetch results')
    } finally {
      setLoading(false)
    }
  }, [])

  // Debounce
  useEffect(() => {
    const t = setTimeout(() => search(query, type), 400)
    return () => clearTimeout(t)
  }, [query, type, search])

  const isSearching = query.trim().length > 0

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-10">
      {/* Hero */}
      <div className="text-center space-y-3">
        <h1 className="text-5xl font-bold tracking-tight">🎬 FilmRate</h1>
        <p className="text-zinc-400 text-lg">
          Ratings from IMDb, Rotten Tomatoes & Metacritic — instantly
        </p>
      </div>

      {/* Search */}
      <SearchBar
        query={query}
        type={type}
        onQueryChange={setQuery}
        onTypeChange={setType}
      />

      {/* Results */}
      {isSearching ? (
        <section>
          <p className="text-zinc-400 text-sm mb-4">
            {loading ? 'Searching...' : error ?? `${total} results for "${query}"`}
          </p>
          <MovieGrid items={results} loading={loading} variant="search" onSelect={setSelectedId} />
        </section>
      ) : (
        <section>
          <h2 className="text-lg font-semibold text-zinc-300 mb-4">⭐ Featured</h2>
          <MovieGrid items={featuredMovies} loading={false} variant="featured" onSelect={setSelectedId} />
        </section>
      )}
       {selectedId && (
        <MovieModal imdbID={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </div>
  )
}